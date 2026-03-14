from drf_spectacular.utils import extend_schema
from rest_framework import permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken

from apps.accounts.serializers import LoginSerializer, RegisterSerializer, UserSerializer


class RegisterView(APIView):
	permission_classes = [permissions.AllowAny]

	@extend_schema(request=RegisterSerializer, responses={201: UserSerializer})
	def post(self, request):
		serializer = RegisterSerializer(data=request.data)
		serializer.is_valid(raise_exception=True)
		user = serializer.save()
		return Response({"message": "Registration successful.", "data": UserSerializer(user).data}, status=status.HTTP_201_CREATED)


class LoginView(APIView):
	permission_classes = [permissions.AllowAny]

	@extend_schema(request=LoginSerializer)
	def post(self, request):
		serializer = LoginSerializer(data=request.data)
		serializer.is_valid(raise_exception=True)
		user = serializer.validated_data["user"]
		refresh = RefreshToken.for_user(user)
		return Response(
			{
				"message": "Login successful.",
				"data": {
					"access": str(refresh.access_token),
					"refresh": str(refresh),
					"user": UserSerializer(user).data,
				},
			}
		)


class ProfileView(APIView):
	permission_classes = [permissions.IsAuthenticated]

	@extend_schema(responses={200: UserSerializer})
	def get(self, request):
		return Response({"data": UserSerializer(request.user).data})
