from apps.progress.models import UserAdventureFlag

from .models import UserCharacterMet, UserInventoryItem


def set_adventure_flag(user, key: str, value: str = "") -> None:
    UserAdventureFlag.objects.get_or_create(user=user, flag_key=key, defaults={"value": value})


def user_adventure_flags(user) -> set[str]:
    explicit = set(UserAdventureFlag.objects.filter(user=user).values_list("flag_key", flat=True))
    met = {f"met_{slug}" for slug in UserCharacterMet.objects.filter(user=user).values_list("character__slug", flat=True)}
    has = {f"has_{slug}" for slug in UserInventoryItem.objects.filter(user=user).values_list("item__slug", flat=True)}
    return explicit | met | has


def filter_steps_by_flags(steps: list, user_flags: set[str]) -> list:
    result = []
    for step in steps:
        required = step.get("if_flag")
        excluded = step.get("if_not_flag")
        if required and required not in user_flags:
            continue
        if excluded and excluded in user_flags:
            continue
        result.append(step)
    return result
