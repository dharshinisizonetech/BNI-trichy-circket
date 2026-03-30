"""
Unit & integration tests for the Form Submission API.

Run with:
    pytest tests/ -v
"""

import io
import uuid
import pytest
import pytest_asyncio
from unittest.mock import AsyncMock, MagicMock, patch
from httpx import AsyncClient, ASGITransport

from app.main import app
from app.schemas.user import UserCreate


# ─────────────────────────────────────────────────────────────────────────────
# Fixtures
# ─────────────────────────────────────────────────────────────────────────────

@pytest.fixture
def valid_form_data():
    return {
        "name": "Alice Smith",
        "business": "Acme Corp",
        "category": "Technology",
        "phone_no": "+14155552671",
        "team_name": "Engineering",
        "role": "Backend Developer",
    }


@pytest.fixture
def small_png_bytes():
    """Minimal valid 1×1 PNG (67 bytes)."""
    return (
        b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x01"
        b"\x00\x00\x00\x01\x08\x02\x00\x00\x00\x90wS\xde\x00\x00"
        b"\x00\x0cIDATx\x9cc\xf8\x0f\x00\x00\x01\x01\x00\x05\x18"
        b"\xd8N\x00\x00\x00\x00IEND\xaeB`\x82"
    )


# ─────────────────────────────────────────────────────────────────────────────
# Schema / Validation Tests (no DB/MinIO needed)
# ─────────────────────────────────────────────────────────────────────────────

class TestUserSchema:
    def test_valid_data_passes(self):
        u = UserCreate(
            name="Bob",
            business="BobCo",
            category="Retail",
            phone_no="+12125550100",
        )
        assert u.name == "Bob"
        assert u.phone_no == "+12125550100"

    def test_phone_without_plus(self):
        u = UserCreate(
            name="Bob",
            business="BobCo",
            category="Retail",
            phone_no="12125550100",
        )
        assert u.phone_no == "12125550100"

    @pytest.mark.parametrize("bad_phone", ["abc", "123", "+0123", "12 34 56"])
    def test_invalid_phone_raises(self, bad_phone):
        from pydantic import ValidationError
        with pytest.raises(ValidationError):
            UserCreate(name="X", business="Y", category="Z", phone_no=bad_phone)

    def test_empty_name_raises(self):
        from pydantic import ValidationError
        with pytest.raises(ValidationError):
            UserCreate(name="   ", business="Y", category="Z", phone_no="+12125550100")

    def test_optional_fields_default_none(self):
        u = UserCreate(
            name="Carol",
            business="CarolCo",
            category="Finance",
            phone_no="+447911123456",
        )
        assert u.team_name is None
        assert u.role is None


# ─────────────────────────────────────────────────────────────────────────────
# Helper Tests
# ─────────────────────────────────────────────────────────────────────────────

class TestHelpers:
    def test_clamp_within(self):
        from app.utils.helpers import clamp
        assert clamp(5, 1, 10) == 5

    def test_clamp_below(self):
        from app.utils.helpers import clamp
        assert clamp(0, 1, 10) == 1

    def test_clamp_above(self):
        from app.utils.helpers import clamp
        assert clamp(200, 1, 100) == 100

    def test_parse_uuid_valid(self):
        from app.utils.helpers import parse_uuid
        uid = str(uuid.uuid4())
        assert parse_uuid(uid) == uuid.UUID(uid)

    def test_parse_uuid_invalid(self):
        from app.utils.helpers import parse_uuid
        assert parse_uuid("not-a-uuid") is None


# ─────────────────────────────────────────────────────────────────────────────
# API Endpoint Tests (mocked DB + MinIO)
# ─────────────────────────────────────────────────────────────────────────────

def _make_mock_user(**kwargs):
    """Return a MagicMock that looks like a User ORM object."""
    from datetime import datetime, timezone
    defaults = dict(
        id=uuid.uuid4(),
        name="Alice",
        photo_url="http://localhost:9000/user-photos/test.jpg",
        business="Acme",
        category="Tech",
        phone_no="+12125550100",
        team_name=None,
        role=None,
        created_at=datetime.now(timezone.utc),
        updated_at=datetime.now(timezone.utc),
    )
    defaults.update(kwargs)
    mock = MagicMock()
    for k, v in defaults.items():
        setattr(mock, k, v)
    return mock


@pytest.mark.asyncio
class TestCreateUser:
    async def test_create_user_success(self, valid_form_data, small_png_bytes):
        mock_user = _make_mock_user(**{k: v for k, v in valid_form_data.items()})

        with (
            patch("app.api.routes.upload_image", new_callable=AsyncMock,
                  return_value="http://localhost:9000/user-photos/img.jpg") as mock_upload,
            patch("app.api.routes.crud_user.create_user", new_callable=AsyncMock,
                  return_value=mock_user),
            patch("app.db.session.get_db", return_value=AsyncMock()),
        ):
            async with AsyncClient(
                transport=ASGITransport(app=app), base_url="http://test"
            ) as client:
                response = await client.post(
                    "/api/v1/users/",
                    data=valid_form_data,
                    files={"photo": ("test.png", io.BytesIO(small_png_bytes), "image/png")},
                )

            mock_upload.assert_awaited_once()
            assert response.status_code == 201
            body = response.json()
            assert body["name"] == mock_user.name

    async def test_create_user_missing_photo_returns_422(self, valid_form_data):
        async with AsyncClient(
            transport=ASGITransport(app=app), base_url="http://test"
        ) as client:
            response = await client.post("/api/v1/users/", data=valid_form_data)
        assert response.status_code == 422

    async def test_create_user_bad_phone_returns_422(self, small_png_bytes):
        data = {
            "name": "X",
            "business": "Y",
            "category": "Z",
            "phone_no": "abc",
        }
        async with AsyncClient(
            transport=ASGITransport(app=app), base_url="http://test"
        ) as client:
            response = await client.post(
                "/api/v1/users/",
                data=data,
                files={"photo": ("t.png", io.BytesIO(small_png_bytes), "image/png")},
            )
        assert response.status_code == 422


@pytest.mark.asyncio
class TestGetUser:
    async def test_get_existing_user(self):
        mock_user = _make_mock_user()

        with patch(
            "app.api.routes.crud_user.get_user_by_id",
            new_callable=AsyncMock,
            return_value=mock_user,
        ):
            async with AsyncClient(
                transport=ASGITransport(app=app), base_url="http://test"
            ) as client:
                response = await client.get(f"/api/v1/users/{mock_user.id}")

        assert response.status_code == 200
        assert response.json()["id"] == str(mock_user.id)

    async def test_get_nonexistent_user_returns_404(self):
        with patch(
            "app.api.routes.crud_user.get_user_by_id",
            new_callable=AsyncMock,
            return_value=None,
        ):
            async with AsyncClient(
                transport=ASGITransport(app=app), base_url="http://test"
            ) as client:
                response = await client.get(f"/api/v1/users/{uuid.uuid4()}")

        assert response.status_code == 404


@pytest.mark.asyncio
class TestListUsers:
    async def test_list_users_returns_paginated_response(self):
        mock_users = [_make_mock_user(name=f"User{i}") for i in range(3)]

        with patch(
            "app.api.routes.crud_user.list_users",
            new_callable=AsyncMock,
            return_value=(3, mock_users),
        ):
            async with AsyncClient(
                transport=ASGITransport(app=app), base_url="http://test"
            ) as client:
                response = await client.get("/api/v1/users/?page=1&page_size=10")

        assert response.status_code == 200
        body = response.json()
        assert body["total"] == 3
        assert body["page"] == 1
        assert len(body["items"]) == 3

    async def test_list_users_invalid_page_returns_422(self):
        async with AsyncClient(
            transport=ASGITransport(app=app), base_url="http://test"
        ) as client:
            response = await client.get("/api/v1/users/?page=0")
        assert response.status_code == 422


@pytest.mark.asyncio
class TestDeleteUser:
    async def test_delete_existing_user(self):
        mock_user = _make_mock_user()

        with (
            patch("app.api.routes.crud_user.get_user_by_id",
                  new_callable=AsyncMock, return_value=mock_user),
            patch("app.api.routes.crud_user.delete_user",
                  new_callable=AsyncMock),
            patch("app.api.routes.delete_image") as mock_del_img,
        ):
            async with AsyncClient(
                transport=ASGITransport(app=app), base_url="http://test"
            ) as client:
                response = await client.delete(f"/api/v1/users/{mock_user.id}")

            mock_del_img.assert_called_once_with(mock_user.photo_url)

        assert response.status_code == 200
        assert "deleted" in response.json()["message"]

    async def test_delete_nonexistent_user_returns_404(self):
        with patch(
            "app.api.routes.crud_user.get_user_by_id",
            new_callable=AsyncMock,
            return_value=None,
        ):
            async with AsyncClient(
                transport=ASGITransport(app=app), base_url="http://test"
            ) as client:
                response = await client.delete(f"/api/v1/users/{uuid.uuid4()}")

        assert response.status_code == 404


@pytest.mark.asyncio
class TestHealthCheck:
    async def test_health_endpoint(self):
        async with AsyncClient(
            transport=ASGITransport(app=app), base_url="http://test"
        ) as client:
            response = await client.get("/health")
        assert response.status_code == 200
        assert response.json()["status"] == "ok"
