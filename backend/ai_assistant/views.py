import os
import json

from django.http import JsonResponse
from django.views.decorators.http import require_POST
from django.views.decorators.csrf import csrf_exempt
from google import genai


@csrf_exempt
@require_POST
def chatbot(request):

    try:
        data = json.loads(request.body)
        user_message = data.get("message", "").strip()

        if not user_message:
            return JsonResponse(
                {"error": "Please enter a message."},
                status=400
            )

        api_key = os.getenv("GEMINI_API_KEY")

        if not api_key:
            return JsonResponse(
                {"error": "Gemini API key not configured."},
                status=500
            )

        client = genai.Client(api_key=api_key)

        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=(
                "You are a healthcare information assistant. "
                "Provide general health information only. "
                "Do not diagnose diseases or prescribe medicines. "
                "Encourage professional medical care when appropriate.\n\n"
                f"User: {user_message}"
            )
        )

        return JsonResponse({
            "reply": response.text
        })

    except Exception as e:
        return JsonResponse(
            {"error": str(e)},
            status=500
        )