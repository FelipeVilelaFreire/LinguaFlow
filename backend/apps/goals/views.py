from datetime import date

from rest_framework import mixins, status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import Goal
from .selectors import current_goal_for_user, goals_for_user, monthly_goal_history
from .serializers import GoalSerializer, OnboardingSerializer
from .services import activate_goal, create_onboarding_goal, delete_goal_and_pick_next


class GoalViewSet(mixins.DestroyModelMixin, viewsets.ReadOnlyModelViewSet):
    serializer_class = GoalSerializer
    queryset = Goal.objects.select_related("source_language", "target_language", "user").order_by("-id")

    def get_queryset(self):
        return goals_for_user(self.request.user)

    @action(detail=False, methods=["get"])
    def current(self, request):
        goal = current_goal_for_user(request.user)
        if not goal:
            return Response({"detail": "No goal found."}, status=status.HTTP_404_NOT_FOUND)
        return Response(self.get_serializer(goal).data)

    @action(detail=False, methods=["get"], permission_classes=[IsAuthenticated])
    def history(self, request):
        try:
            payload = monthly_goal_history(
                request.user,
                year=int(request.query_params["year"]) if "year" in request.query_params else None,
                month=int(request.query_params["month"]) if "month" in request.query_params else None,
            )
        except ValueError:
            return Response({"detail": "Invalid month or year."}, status=status.HTTP_400_BAD_REQUEST)

        goal_payload = []
        for goal in payload["goals"]:
            days = []
            for day_number in range(1, payload["last_day"] + 1):
                current = date(payload["year"], payload["month"], day_number)
                day_key = current.isoformat()
                day_completions = payload["completions_by_goal_and_day"][(goal.id, day_key)]
                days.append(
                    {
                        "date": day_key,
                        "planned": current.weekday() in (goal.study_weekdays or []),
                        "completed": len(day_completions) > 0,
                        "completion_count": len(day_completions),
                        "lessons": day_completions,
                    }
                )
            goal_payload.append({"goal": self.get_serializer(goal).data, "days": days})

        return Response({"year": payload["year"], "month": payload["month"], "goals": goal_payload})

    @action(detail=False, methods=["post"], permission_classes=[IsAuthenticated])
    def onboarding(self, request):
        serializer = OnboardingSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        goal = create_onboarding_goal(request.user, serializer.validated_data)
        return Response(self.get_serializer(goal).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["post"], permission_classes=[IsAuthenticated])
    def activate(self, request, pk=None):
        goal = self.get_object()
        return Response(self.get_serializer(activate_goal(request.user, goal)).data)

    def destroy(self, request, *args, **kwargs):
        goal = self.get_object()
        next_goal = delete_goal_and_pick_next(request.user, goal)
        return Response({"current_goal": self.get_serializer(next_goal).data if next_goal else None})
