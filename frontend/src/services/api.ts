const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";

export async function createUser(payload: FormData): Promise<unknown> {
  const baseUrl = API_BASE_URL.trim();
  if (!baseUrl) {
    return { skipped: true, reason: "missing_api_base_url" };
  }

  const response = await fetch(`${baseUrl}/users`, {
    method: "POST",
    body: payload,
  });

  if (!response.ok) {
    let errorMessage = "Unable to register player.";
    try {
      const data = (await response.json()) as { message?: string };
      if (data?.message) errorMessage = data.message;
    } catch {
      // Keep fallback message when response body is not JSON.
    }
    throw new Error(errorMessage);
  }

  return response.json().catch(() => ({}));
}
