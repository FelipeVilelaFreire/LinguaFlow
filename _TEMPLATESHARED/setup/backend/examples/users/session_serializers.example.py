from rest_framework import serializers


class SessionUserSerializer(serializers.Serializer):
    id = serializers.CharField()
    display_name = serializers.CharField()
    email = serializers.EmailField()
    avatar_url = serializers.CharField(allow_null=True)


class SessionSerializer(serializers.Serializer):
    status = serializers.CharField()
    user = SessionUserSerializer(allow_null=True)
    permissions = serializers.ListField(child=serializers.CharField())
    onboarding_required = serializers.BooleanField()


def build_session_payload(user):
    if not user or not user.is_authenticated:
        return {
            'status': 'unauthenticated',
            'user': None,
            'permissions': [],
            'onboarding_required': False,
        }

    permissions = sorted(user.get_all_permissions())
    return {
        'status': 'authenticated',
        'user': {
            'id': str(user.pk),
            'display_name': user.get_full_name() or user.get_username(),
            'email': user.email,
            'avatar_url': getattr(getattr(user, 'profile', None), 'avatar_url', None),
        },
        'permissions': permissions,
        'onboarding_required': bool(getattr(user, 'onboarding_required', False)),
    }

