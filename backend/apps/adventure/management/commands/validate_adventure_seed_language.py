from pathlib import Path
import re
import unicodedata

from django.conf import settings
from django.core.management.base import BaseCommand, CommandError


LINE_RE = re.compile(r"""["']line["']\s*:\s*["']([^"']*)["']""")

BLOCKED_FILE_MARKERS = (
    "pt-br",
    "portugues quebrado",
)

BLOCKED_LINE_MARKERS = (
    "voce",
    "voces",
    "senao",
    "entao",
    "cabeca",
    "manha",
    "pao",
    "ultima coisa",
    "vamos falar",
)


def normalize(value: str) -> str:
    return "".join(
        char
        for char in unicodedata.normalize("NFD", value.casefold())
        if unicodedata.category(char) != "Mn"
    )


class Command(BaseCommand):
    help = "Validate that adventure NPC lines do not use PT-BR bridge text."

    def handle(self, *args, **options):
        seeds_root = Path(settings.BASE_DIR) / "apps" / "adventure" / "seeds"
        failures = []

        for path in seeds_root.rglob("*.py"):
            text = path.read_text(encoding="utf-8")
            normalized_text = normalize(text)

            for marker in BLOCKED_FILE_MARKERS:
                if normalize(marker) in normalized_text:
                    failures.append(f"{path.relative_to(settings.BASE_DIR)}: blocked marker {marker!r}")

            if path.parent.name != "phases":
                continue

            for line_number, line in enumerate(text.splitlines(), start=1):
                match = LINE_RE.search(line)
                if not match:
                    continue

                npc_line = normalize(match.group(1))
                for marker in BLOCKED_LINE_MARKERS:
                    if normalize(marker) in npc_line:
                        failures.append(
                            f"{path.relative_to(settings.BASE_DIR)}:{line_number}: "
                            f"blocked Portuguese marker in NPC line: {marker!r}"
                        )

        if failures:
            preview = "\n".join(failures[:40])
            remaining = len(failures) - 40
            if remaining > 0:
                preview += f"\n... and {remaining} more"
            raise CommandError(preview)

        self.stdout.write(self.style.SUCCESS("Adventure seed language validation passed."))
