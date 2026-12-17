import unittest
from types import SimpleNamespace
from unittest.mock import patch

from main import Credentials, sign_in, sign_up


class FakeAuth:
    def __init__(self) -> None:
        self.signup_credentials = None
        self.login_credentials = None

    def sign_up(self, credentials: dict[str, str]) -> SimpleNamespace:
        self.signup_credentials = credentials
        return SimpleNamespace(
            user=SimpleNamespace(id="user-id"),
            session=None,
        )

    def sign_in_with_password(self, credentials: dict[str, str]) -> SimpleNamespace:
        self.login_credentials = credentials
        return SimpleNamespace(session=SimpleNamespace(access_token="token"))


class AuthEndpointTests(unittest.TestCase):
    def setUp(self) -> None:
        self.auth = FakeAuth()
        self.client = SimpleNamespace(auth=self.auth)

    @patch("main.get_supabase")
    def test_sign_up_sends_credentials_to_supabase_and_requires_confirmation(
        self, get_supabase
    ) -> None:
        get_supabase.return_value = self.client

        result = sign_up(Credentials(email="Person@example.com", password="safe-pass-123"))

        self.assertEqual(
            self.auth.signup_credentials,
            {"email": "person@example.com", "password": "safe-pass-123"},
        )
        self.assertTrue(result.requires_email_confirmation)

    @patch("main.get_supabase")
    def test_sign_in_accepts_the_account_credentials(self, get_supabase) -> None:
        get_supabase.return_value = self.client

        result = sign_in(Credentials(email="Person@example.com", password="safe-pass-123"))

        self.assertEqual(
            self.auth.login_credentials,
            {"email": "person@example.com", "password": "safe-pass-123"},
        )
        self.assertEqual(result.message, "Signed in successfully.")


if __name__ == "__main__":
    unittest.main()
