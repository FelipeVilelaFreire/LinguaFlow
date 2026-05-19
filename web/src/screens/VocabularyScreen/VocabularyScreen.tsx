"use client";

import { STRINGS, contentService } from "@linguaflow/shared-core";
import type { Favorite } from "@linguaflow/shared-core";
import { BookMarked, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import styles from "./VocabularyScreen.module.css";

export function VocabularyScreen() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [filter, setFilter] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    contentService.listFavorites()
      .then(setFavorites)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const scenarios = useMemo(() => getUnique(favorites.map((favorite) => favorite.phrase.scenario_title)), [favorites]);
  const filtered = filter ? favorites.filter((favorite) => favorite.phrase.scenario_title === filter) : favorites;

  async function removeFavorite(id: number) {
    await contentService.removeFavorite(id);
    setFavorites((current) => current.filter((favorite) => favorite.id !== id));
  }

  if (loading) return <VocabularySkeleton />;
  if (error) return <State message={STRINGS.vocabulary.loadError} />;

  return (
    <main className={styles.page}>
      <section className={styles.shell}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>{STRINGS.vocabulary.eyebrow}</p>
            <h1>{STRINGS.vocabulary.title}</h1>
            <span>{STRINGS.vocabulary.subtitle}</span>
          </div>
        </header>

        {scenarios.length > 0 ? (
          <nav className={styles.filters} aria-label={STRINGS.vocabulary.eyebrow}>
            <button className={filter === null ? styles.selected : ""} onClick={() => setFilter(null)} type="button">
              {STRINGS.vocabulary.filterAll}
              <span>{favorites.length}</span>
            </button>
            {scenarios.map((scenario) => (
              <button
                className={filter === scenario ? styles.selected : ""}
                key={scenario}
                onClick={() => setFilter(filter === scenario ? null : scenario)}
                type="button"
              >
                {scenario}
              </button>
            ))}
          </nav>
        ) : null}

        {favorites.length === 0 ? <EmptyState /> : null}

        {favorites.length > 0 && filtered.length === 0 ? (
          <p className={styles.emptyLine}>{STRINGS.vocabulary.filterEmpty}</p>
        ) : null}

        {filtered.length > 0 ? (
          <section className={styles.list}>
            {filtered.map((favorite) => (
              <article className={styles.card} key={favorite.id}>
                <div className={styles.cardBody}>
                  <h2>{favorite.phrase.target_text}</h2>
                  <p>{favorite.phrase.source_text}</p>
                  <div className={styles.cardFooter}>
                    {favorite.phrase.scenario_title ? (
                      <span>{favorite.phrase.scenario_title}</span>
                    ) : <span />}
                    <button aria-label={STRINGS.vocabulary.remove} className={styles.remove} onClick={() => removeFavorite(favorite.id)} type="button">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        ) : null}
      </section>
    </main>
  );
}

function EmptyState() {
  return (
    <section className={styles.emptyCard}>
      <div>
        <BookMarked size={22} />
      </div>
      <h2>{STRINGS.vocabulary.emptyTitle}</h2>
      <p>{STRINGS.vocabulary.emptyDetail}</p>
    </section>
  );
}

function VocabularySkeleton() {
  return (
    <main className={styles.page}>
      <section className={styles.shell}>
        <div className={styles.headerSkeleton}>
          <span />
          <strong />
          <em />
        </div>
        {[1, 2, 3].map((item) => <div className={styles.cardSkeleton} key={item}><span /><em /></div>)}
      </section>
    </main>
  );
}

function State({ message }: { message: string }) {
  return (
    <main className={styles.page}>
      <section className={styles.shell}>
        <p className={styles.emptyLine}>{message}</p>
      </section>
    </main>
  );
}

function getUnique(values: Array<string | null | undefined>) {
  return Array.from(new Set(values.filter((value): value is string => Boolean(value))));
}
