from rest_framework.views import exception_handler


def custom_exception_handler(exc, context):
    response = exception_handler(exc, context)
    if response is None:
        return response

    if isinstance(response.data, dict):
        message = response.data.get("detail", "Request failed.")
        errors = {k: v for k, v in response.data.items() if k != "detail"}
    else:
        message = "Request failed."
        errors = response.data

    response.data = {
        "message": message,
        "errors": errors,
        "status_code": response.status_code,
    }
    return response
