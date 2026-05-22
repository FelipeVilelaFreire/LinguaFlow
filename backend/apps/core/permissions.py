from rest_framework.permissions import IsAuthenticated


class IsAuthenticatedUser(IsAuthenticated):
    """Named project-level alias for endpoints that require a logged-in user."""

