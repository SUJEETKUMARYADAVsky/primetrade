from drf_spectacular.utils import extend_schema
from rest_framework import filters, permissions, viewsets

from apps.accounts.models import User
from apps.tasks.models import Task
from apps.tasks.permissions import IsOwnerOrAdmin
from apps.tasks.serializers import TaskSerializer


@extend_schema(tags=["Tasks"])
class TaskViewSet(viewsets.ModelViewSet):
	serializer_class = TaskSerializer
	permission_classes = [permissions.IsAuthenticated, IsOwnerOrAdmin]
	filter_backends = [filters.SearchFilter, filters.OrderingFilter]
	search_fields = ["title", "description", "status"]
	ordering_fields = ["created_at", "updated_at", "status"]

	def get_queryset(self):
		if self.request.user.role == User.Roles.ADMIN:
			return Task.objects.select_related("owner").all()
		return Task.objects.select_related("owner").filter(owner=self.request.user)

	def perform_create(self, serializer):
		serializer.save(owner=self.request.user)
