import os
from functools import lru_cache
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
try:
    from supabase_auth.errors import AuthApiError
except ImportError:  # Compatibility with older Supabase Python clients.
    from gotrue.errors import AuthApiError
from pydantic import BaseModel, EmailStr, Field
from supabase import Client, create_client

load_dotenv(Path(__file__).with_name(".env"))


class Credentials(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class AuthResult(BaseModel):
    message: str
    requires_email_confirmation: bool = False


@lru_cache(maxsize=1)
def get_supabase() -> Client:
    url = os.getenv("SUPABASE_URL")
    key = os.getenv("SUPABASE_PUBLISHABLE_KEY") or os.getenv("SUPABASE_KEY")
    if not url or not key:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in the backend environment.",
        )
    return create_client(url, key)


app = FastAPI(title="MyBankingApp Authentication API")

allowed_origins = [
    origin.strip()
    for origin in os.getenv(
        "CORS_ORIGINS",
        "http://localhost:8081,http://127.0.0.1:8081,http://localhost:8082,http://127.0.0.1:8082",
    ).split(",")
    if origin.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Authorization"],
)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/auth/signup", response_model=AuthResult, status_code=status.HTTP_201_CREATED)
def sign_up(credentials: Credentials) -> AuthResult:
    try:
        response = get_supabase().auth.sign_up(
            {
                "email": str(credentials.email).lower(),
                "password": credentials.password,
            }
        )
    except AuthApiError as error:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=error.message,
        ) from error

    if response.user is None:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Supabase did not return a user after account creation.",
        )

    requires_confirmation = response.session is None
    return AuthResult(
        message=(
            "Account created. Check your email to confirm it, then sign in."
            if requires_confirmation
            else "Account created. You can now sign in."
        ),
        requires_email_confirmation=requires_confirmation,
    )


@app.post("/auth/login", response_model=AuthResult)
def sign_in(credentials: Credentials) -> AuthResult:
    try:
        response = get_supabase().auth.sign_in_with_password(
            {
                "email": str(credentials.email).lower(),
                "password": credentials.password,
            }
        )
    except AuthApiError as error:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Unable to sign in. Check your email, password, and email confirmation.",
        ) from error

    if response.session is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Confirm your email before signing in.",
        )

    return AuthResult(message="Signed in successfully.")
