from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import StudyDay
from .selectors import active_study_day_for_user, modules_for_language, phrases_query, scenarios_query, study_days_query
from .serializers import PhraseSerializer, ScenarioSerializer, StudyDaySerializer, StudyModuleSerializer
from .services import complete_study_day


class PhraseViewSet(viewsets.ModelViewSet):
    serializer_class = PhraseSerializer

    def get_queryset(self):
        return phrases_query(
            category=self.request.query_params.get("category"),
            scenario=self.request.query_params.get("scenario"),
        )


class ScenarioViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = ScenarioSerializer

    def get_queryset(self):
        return scenarios_query()


class StudyModuleViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = StudyModuleSerializer

    def get_queryset(self):
        return modules_for_language(self.request.user, self.request.query_params.get("lang"))


class StudyDayViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = StudyDaySerializer
    queryset = StudyDay.objects.all()

    def get_queryset(self):
        return study_days_query()

    @action(detail=False, methods=["get"])
    def today(self, request):
        study_day = active_study_day_for_user(request.user)
        if not study_day:
            return Response({"detail": "No active study day found."}, status=404)
        return Response(self.get_serializer(study_day).data)

    @action(detail=True, methods=["post"], permission_classes=[IsAuthenticated])
    def complete(self, request, pk=None):
        study_day = self.get_object()
        completion, created = complete_study_day(request.user, study_day)
        return Response({"completed": True, "created": created, "completed_at": completion.completed_at})
