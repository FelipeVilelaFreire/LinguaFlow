def repair_mojibake(value: str) -> str:
    if not isinstance(value, str) or not value:
        return value

    current = value
    for _ in range(3):
        candidate = _decode_once(current)
        if candidate == current:
            break
        if _mojibake_score(candidate) > _mojibake_score(current):
            break
        current = candidate
    return current


def _decode_once(value: str) -> str:
    for encoding in ("latin1", "cp1252"):
        try:
            return value.encode(encoding).decode("utf-8")
        except UnicodeError:
            continue
    return value


def _mojibake_score(value: str) -> int:
    return sum(
        value.count(marker)
        for marker in (
            "Ãƒ",
            "Ã‚",
            "Ã¢",
            "Ã…",
            "Æ’",
            "ï¿½",
            "ðŸ",
            "âœ",
            "âš",
            "â€",
        )
    )
