from django.contrib.auth import get_user_model
from django.contrib.auth.hashers import make_password
from django.contrib.auth import authenticate, login
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST
import json

User = get_user_model()


@csrf_exempt
@require_POST
def register(request):

    try:
        data = json.loads(request.body)

        full_name = data.get("full_name", "").strip()
        email = data.get("email", "").strip()
        phone = data.get("phone", "").strip()
        password = data.get("password", "")
        role = data.get("role", "patient")

        if not full_name or not email or not password:
            return JsonResponse({
                "error": "Please fill all required fields."
            }, status=400)

        if User.objects.filter(email=email).exists():
            return JsonResponse({
                "error": "Email already registered."
            }, status=400)

        user = User.objects.create(
            username=email,
            first_name=full_name,
            email=email,
            phone_number=phone,
            password=make_password(password),
            role=role
        )

        return JsonResponse({
            "message": "Registration successful!"
        })

    except Exception as e:
        return JsonResponse({
            "error": str(e)
        }, status=500)
@csrf_exempt
@require_POST
def user_login(request):

    try:
        data = json.loads(request.body)

        email = data.get("email", "").strip()
        password = data.get("password", "")

        if not email or not password:
            return JsonResponse({
                "error": "Email and password are required."
            }, status=400)

        user = authenticate(
            request,
            username=email,
            password=password
        )

        if user is None:
            return JsonResponse({
                "error": "Invalid email or password."
            }, status=401)

        login(request, user)

        return JsonResponse({
            "message": "Login successful!",
            "name": user.first_name,
            "role": user.role
        })

    except Exception as e:
        return JsonResponse({
            "error": str(e)
        }, status=500)