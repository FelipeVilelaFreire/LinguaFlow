from rest_framework_simplejwt.tokens import RefreshToken

from .serializers import UserSerializer


def build_auth_payload(user):
    refresh = RefreshToken.for_user(user)
    return {
        "access": str(refresh.access_token),
        "refresh": str(refresh),
        "user": UserSerializer(user).data,
    }


def refresh_access_token(refresh_token: str) -> str:
    refresh = RefreshToken(refresh_token)
    return str(refresh.access_token)

