import uuid
import logging

logger = logging.getLogger(__name__)


def parse_uuid(value: str) -> uuid.UUID | None:
    try:
        return uuid.UUID(value)
    except (ValueError, AttributeError):
        return None


def clamp(value: int, min_val: int, max_val: int) -> int:
    return max(min_val, min(value, max_val))
