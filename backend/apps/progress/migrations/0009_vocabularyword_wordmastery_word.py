from django.db import migrations, models
import django.db.models.deletion


def backfill_vocabulary_words(apps, schema_editor):
    VocabularyWord = apps.get_model("progress", "VocabularyWord")
    WordMastery = apps.get_model("progress", "WordMastery")

    for mastery in WordMastery.objects.all().iterator():
        word_id = mastery.word_id
        lang_code = (mastery.lang_code or "").lower()
        if not lang_code and "_" in word_id:
            lang_code = word_id.split("_", 1)[0].lower()
        word, _ = VocabularyWord.objects.get_or_create(
            word_id=word_id,
            defaults={
                "lang_code": lang_code,
                "target": mastery.target or word_id,
                "native": mastery.native or "",
            },
        )
        mastery.vocabulary_word_id = word.id
        mastery.save(update_fields=["vocabulary_word"])


def reverse_backfill_vocabulary_words(apps, schema_editor):
    WordMastery = apps.get_model("progress", "WordMastery")

    for mastery in WordMastery.objects.select_related("vocabulary_word").all().iterator():
        if mastery.vocabulary_word_id:
            mastery.word_id = mastery.vocabulary_word.word_id
            mastery.target = mastery.vocabulary_word.target
            mastery.native = mastery.vocabulary_word.native
            mastery.lang_code = mastery.vocabulary_word.lang_code
            mastery.save(update_fields=["word_id", "target", "native", "lang_code"])


class Migration(migrations.Migration):

    dependencies = [
        ("progress", "0008_alter_wordmastery_error_count_and_more"),
    ]

    operations = [
        migrations.CreateModel(
            name="VocabularyWord",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("word_id", models.CharField(max_length=80, unique=True)),
                ("lang_code", models.CharField(db_index=True, max_length=5)),
                ("target", models.CharField(max_length=120)),
                ("native", models.CharField(max_length=120)),
                ("level", models.CharField(blank=True, default="A1", max_length=12)),
                ("introduced_phase", models.PositiveSmallIntegerField(blank=True, null=True)),
                ("introduced_section", models.PositiveSmallIntegerField(blank=True, null=True)),
                ("is_active", models.BooleanField(default=True)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
            ],
            options={
                "ordering": ["lang_code", "word_id"],
            },
        ),
        migrations.AddField(
            model_name="wordmastery",
            name="vocabulary_word",
            field=models.ForeignKey(
                null=True,
                on_delete=django.db.models.deletion.CASCADE,
                related_name="masteries",
                to="progress.vocabularyword",
            ),
        ),
        migrations.RunPython(backfill_vocabulary_words, reverse_backfill_vocabulary_words),
        migrations.AlterUniqueTogether(
            name="wordmastery",
            unique_together=set(),
        ),
        migrations.RemoveField(
            model_name="wordmastery",
            name="word_id",
        ),
        migrations.RemoveField(
            model_name="wordmastery",
            name="target",
        ),
        migrations.RemoveField(
            model_name="wordmastery",
            name="native",
        ),
        migrations.RemoveField(
            model_name="wordmastery",
            name="lang_code",
        ),
        migrations.AlterField(
            model_name="wordmastery",
            name="vocabulary_word",
            field=models.ForeignKey(
                on_delete=django.db.models.deletion.CASCADE,
                related_name="masteries",
                to="progress.vocabularyword",
            ),
        ),
        migrations.AlterUniqueTogether(
            name="wordmastery",
            unique_together={("user", "vocabulary_word")},
        ),
    ]
