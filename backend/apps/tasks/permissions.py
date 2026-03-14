from rest_framework.permissions import BasePermission

from apps.accounts.models import User


class IsOwnerOrAdmin(BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.user.role == User.Roles.ADMIN:
            return True
        return obj.owner_id == request.user.id
