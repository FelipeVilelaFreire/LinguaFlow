from rest_framework import serializers


def validate_password_policy(password: str, confirmation: str | None = None) -> None:
    errors = []
    if len(password or '') < 8:
        errors.append('minimum_length')
    if password and password.lower() == password:
        errors.append('uppercase_required')
    if password and password.upper() == password:
        errors.append('lowercase_required')
    if password and not any(char.isdigit() for char in password):
        errors.append('number_required')
    if confirmation is not None and password != confirmation:
        errors.append('password_mismatch')

    if errors:
        raise serializers.ValidationError({'password': errors})

