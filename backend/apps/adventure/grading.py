from .models import PhaseSection


MISSION_GRADES = ["F", "E", "D", "C", "B", "A", "S", "S+"]
MIN_SECTION_PASS_SCORE = 50

PHASE_GRADE_XP = {
    "F": 10,
    "E": 20,
    "D": 35,
    "C": 55,
    "B": 80,
    "A": 120,
    "S": 155,
    "S+": 190,
}


def grade_for_score(score: int, *, max_consecutive_mistakes: int = 0, exhausted: bool = False) -> str:
    score = max(0, min(100, int(score or 0)))
    if exhausted:
        score = min(score, 45)
    if max_consecutive_mistakes >= 5:
        score = max(0, score - 12)
    elif max_consecutive_mistakes >= 3:
        score = max(0, score - 6)

    if score >= 98:
        return "S+"
    if score >= 94:
        return "S"
    if score >= 86:
        return "A"
    if score >= 76:
        return "B"
    if score >= 66:
        return "C"
    if score >= 50:
        return "D"
    if score >= 30:
        return "E"
    return "F"


def phase_xp_for_grade(grade: str, *, is_boss: bool = False) -> int:
    amount = PHASE_GRADE_XP.get(grade, PHASE_GRADE_XP["F"])
    return int(amount * 1.8) if is_boss else amount


def count_section_questions(section: PhaseSection | None) -> int:
    if not section:
        return 0
    content = section.content or {}
    count = 0
    for key in ("steps", "exercises", "beats"):
        items = content.get(key)
        if not isinstance(items, list):
            continue
        count += sum(1 for item in items if isinstance(item, dict) and item.get("kind") == "multiple_choice")
    return count


def section_score_from_mistakes(*, mistakes: int, question_count: int) -> int:
    mistakes = max(0, int(mistakes or 0))
    question_count = max(0, int(question_count or 0))
    if question_count <= 0:
        return 100 if mistakes <= 0 else max(0, 100 - mistakes * 10)
    penalty = int(round((mistakes / max(1, question_count)) * 100))
    return max(0, min(100, 100 - penalty))


def section_result_payload(
    *,
    mistakes: int,
    question_count: int,
    max_consecutive_mistakes: int = 0,
    exhausted: bool = False,
) -> dict:
    score = section_score_from_mistakes(mistakes=mistakes, question_count=question_count)
    grade = grade_for_score(
        score,
        max_consecutive_mistakes=max_consecutive_mistakes,
        exhausted=exhausted,
    )
    return {
        "score": score,
        "grade": grade,
        "mistakes": max(0, int(mistakes or 0)),
        "question_count": max(0, int(question_count or 0)),
        "max_consecutive_mistakes": max(0, int(max_consecutive_mistakes or 0)),
    }
