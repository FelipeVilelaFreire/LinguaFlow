def optional_user(user):
    return user if getattr(user, "is_authenticated", False) else None
