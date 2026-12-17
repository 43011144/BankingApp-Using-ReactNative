type AuthResponse = {
  message: string;
  requires_email_confirmation: boolean;
};

const apiBaseUrl = process.env.EXPO_PUBLIC_API_URL?.replace(/\/+$/, "");

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getErrorMessage(body: unknown, status: number): string {
  if (isRecord(body)) {
    if (typeof body.detail === "string") {
      return body.detail;
    }

    if (Array.isArray(body.detail) && isRecord(body.detail[0])) {
      const message = body.detail[0].msg;
      if (typeof message === "string") {
        return message;
      }
    }
  }

  return `Request failed (${status}). Please try again.`;
}

async function postAuthRequest(
  path: "/auth/signup" | "/auth/login",
  email: string,
  password: string,
): Promise<AuthResponse> {
  if (!apiBaseUrl) {
    throw new Error("Set EXPO_PUBLIC_API_URL to the address of the Python API.");
  }

  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error("Could not reach the authentication server. Check your API URL.");
    }
    throw error;
  }

  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(getErrorMessage(body, response.status));
  }

  if (
    !isRecord(body) ||
    typeof body.message !== "string" ||
    typeof body.requires_email_confirmation !== "boolean"
  ) {
    throw new Error("The authentication server returned an unexpected response.");
  }

  return {
    message: body.message,
    requires_email_confirmation: body.requires_email_confirmation,
  };
}

export function createAccountWithEmail(
  email: string,
  password: string,
): Promise<AuthResponse> {
  return postAuthRequest("/auth/signup", email, password);
}

export function signInWithEmail(
  email: string,
  password: string,
): Promise<AuthResponse> {
  return postAuthRequest("/auth/login", email, password);
}
