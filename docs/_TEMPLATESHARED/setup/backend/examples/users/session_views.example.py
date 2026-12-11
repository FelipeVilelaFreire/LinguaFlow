from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .session_serializers import SessionSerializer, build_session_payload


class SessionView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        payload = build_session_payload(request.user)
        serializer = SessionSerializer(payload)
        return Response(serializer.data)

