"use client";

import { getAdventureColors, getAdventureThemeVars, getCharacterAvatar, getHeroRankTheme, STRINGS, adventureService, authService, useActiveGoal } from "@linguaflow/shared-core";
import type {
  ApiAdventureCharacter,
  ApiAdventureItem,
  ApiUserChest,
  ApiUserInventoryItem,
  HeroStats,
  ItemRarity,
  User,
} from "@linguaflow/shared-core";
import { useAdventureChapters } from "@linguaflow/shared-core/hooks/adventure";
import { Backpack, BookOpen, CheckCircle2, Gift, Lock, Search, Timer, Unlock, Users, X } from "lucide-react";
import type { CSSProperties } from "react";
import { useEffect, useMemo, useState } from "react";
import { AdventureModuleShell } from "@/src/components/features/adventure";
import { CharacterAvatar } from "@/src/components/shared";
import {
  AdventureCharacterModal,
  AdventureCollectionDetailModal,
  type AdventureCollectionDetail,
  type LearnedWord,
} from "@/src/components/modals";
import styles from "./AdventureCollectionScreen.module.css";

type CollectionKind = "inventory" | "chests" | "words" | "hero" | "characters";
type LockedItem = ApiAdventureItem & { unlock_hint_word_id: string };
type WordTier = "bronze" | "prata" | "ouro" | "diamante" | "esmeralda";

interface CollectionState {
  inventory: ApiUserInventoryItem[];
  chests: ApiUserChest[];
  words: LearnedWord[];
  hero: HeroStats | null;
  characters: ApiAdventureCharacter[];
}

const EMPTY_STATE: CollectionState = {
  inventory: [],
  chests: [],
  words: [],
  hero: null,
  characters: [],
};

const OPENING_SLOTS = 2;

const RARITY_CONFIG: Record<ItemRarity, { color: string; glow: string; border: string; surface: string }> = {
  comum: { color: "#94a3b8", glow: "#94a3b820", border: "#94a3b840", surface: "linear-gradient(160deg, rgba(148,163,184,0.16), rgba(255,255,255,0.035))" },
  raro: { color: "#60a5fa", glow: "#60a5fa24", border: "#60a5fa45", surface: "linear-gradient(160deg, rgba(96,165,250,0.18), rgba(255,255,255,0.04))" },
  epico: { color: "#c084fc", glow: "#c084fc30", border: "#c084fc55", surface: "linear-gradient(160deg, rgba(192,132,252,0.22), rgba(255,255,255,0.045))" },
  lendario: { color: "#fbbf24", glow: "#fbbf2438", border: "#fbbf2465", surface: "linear-gradient(160deg, rgba(251,191,36,0.22), rgba(255,255,255,0.05))" },
  mitico: { color: "#22d3ee", glow: "#22d3ee40", border: "#22d3ee70", surface: "linear-gradient(160deg, rgba(34,211,238,0.24), rgba(192,132,252,0.12), rgba(255,255,255,0.045))" },
};

const CHEST_TIER_CONFIG: Record<ItemRarity, { dark: string; mid: string; light: string; border: string; glow: string }> = {
  comum: { dark: "#5b6573", mid: "#7f8a99", light: "#c7d2e1", border: "#c7d2e166", glow: "#94a3b833" },
  raro: { dark: "#174f89", mid: "#256fb4", light: "#7dd3fc", border: "#7dd3fc78", glow: "#60a5fa42" },
  epico: { dark: "#55308f", mid: "#805ad5", light: "#d8b4fe", border: "#d8b4fe82", glow: "#c084fc4f" },
  lendario: { dark: "#925f12", mid: "#d48a13", light: "#fde68a", border: "#fde68a8c", glow: "#fbbf2459" },
  mitico: { dark: "#0f5f75", mid: "#0f9fba", light: "#99f6e4", border: "#99f6e48c", glow: "#22d3ee66" },
};

const WORD_TIER_CONFIG: Record<WordTier, { color: string }> = {
  bronze: { color: "#cd7f32" },
  prata: { color: "#a8a9ad" },
  ouro: { color: "#f59e0b" },
  diamante: { color: "#38bdf8" },
  esmeralda: { color: "#34d399" },
};

const TITLES: Record<CollectionKind, { eyebrow: string; title: string; subtitle: string }> = {
  inventory: {
    eyebrow: STRINGS.adventure.inventoryEyebrow,
    title: STRINGS.adventure.inventory,
    subtitle: STRINGS.adventure.inventorySubtitle,
  },
  chests: {
    eyebrow: STRINGS.adventure.chestsEyebrow,
    title: STRINGS.adventure.chests,
    subtitle: STRINGS.adventure.chestsSubtitle,
  },
  words: {
    eyebrow: STRINGS.adventure.wordsEyebrow,
    title: STRINGS.adventure.wordsLearned,
    subtitle: STRINGS.adventure.wordsSubtitle,
  },
  hero: {
    eyebrow: STRINGS.adventure.heroEyebrow,
    title: STRINGS.adventure.hero,
    subtitle: STRINGS.adventure.heroSubtitle,
  },
  characters: {
    eyebrow: STRINGS.adventure.charactersEyebrow,
    title: STRINGS.adventure.characters,
    subtitle: STRINGS.adventure.charactersSubtitle,
  },
};

const JOURNEY_ITEMS = ["T1", "T2", "T3", "T4", "T5"];

export function AdventureCollectionScreen({ kind }: { kind: CollectionKind }) {
  const { goal, isLoading: goalLoading } = useActiveGoal();
  const langCode = goal?.target_language?.code ?? "ES";
  const themeStyle = getAdventureThemeVars(getAdventureColors(langCode, "dark")) as CSSProperties;
  const { chapters, isLoading: chaptersLoading, error: chaptersError } = useAdventureChapters(langCode);
  const [data, setData] = useState<CollectionState>(EMPTY_STATE);
  const [lockedItems, setLockedItems] = useState<LockedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCharacter, setSelectedCharacter] = useState<ApiAdventureCharacter | null>(null);
  const [selectedDetail, setSelectedDetail] = useState<AdventureCollectionDetail | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [wordQuery, setWordQuery] = useState("");
  const chapterSlug = chapters[0]?.slug;
  const heroDisplayName = user?.first_name?.trim() || user?.username?.trim() || STRINGS.adventure.hero;

  useEffect(() => {
    let cancelled = false;
    authService.me()
      .then((nextUser) => {
        if (!cancelled) setUser(nextUser);
      })
      .catch(() => {
        if (!cancelled) setUser(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    loadCollection(kind, langCode, chapterSlug)
      .then((nextData) => {
        if (!cancelled) setData(nextData);
      })
      .catch(() => {
        if (!cancelled) setError(STRINGS.adventure.collectionLoadError);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [chapterSlug, kind, langCode]);

  useEffect(() => {
    if (kind !== "inventory" || !chapterSlug) {
      setLockedItems([]);
      return;
    }

    let cancelled = false;
    adventureService.listLockedItems(chapterSlug)
      .then((result) => {
        if (!cancelled) setLockedItems(result.locked);
      })
      .catch(() => {
        if (!cancelled) setLockedItems([]);
      });

    return () => {
      cancelled = true;
    };
  }, [chapterSlug, kind]);

  useEffect(() => {
    if (kind !== "chests") return undefined;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [kind]);

  async function refreshCollection() {
    setData(await loadCollection(kind, langCode, chapterSlug));
  }

  const title = TITLES[kind];
  const count = useMemo(() => getCount(kind, data), [kind, data]);

  if (goalLoading && !goal) return <main className={styles.statePage} style={themeStyle}><StateMessage message={STRINGS.adventure.loading} /></main>;
  if (chaptersLoading) return <main className={styles.statePage} style={themeStyle}><StateMessage message={STRINGS.adventure.loading} /></main>;
  if (chaptersError) return <main className={styles.statePage} style={themeStyle}><StateMessage message={chaptersError} /></main>;

  return (
    <AdventureModuleShell activeTab={kind} chapters={chapters} langCode={langCode}>
      <main className={styles.page}>
      {kind !== "hero" ? <header className={styles.header}>
        <div>
          {kind === "characters" ? <p>{title.eyebrow}</p> : null}
          <h1>{title.title}</h1>
          <span>{title.subtitle}</span>
        </div>
        <strong className={kind === "characters" ? styles.countBadge : undefined}>{count}</strong>
      </header> : null}

      {loading ? <StateMessage message={STRINGS.adventure.loading} /> : null}
      {error ? <StateMessage message={error} /> : null}
      {!loading && !error ? renderCollection(kind, data, lockedItems, setSelectedCharacter, setSelectedDetail, langCode, now, wordQuery, setWordQuery, heroDisplayName) : null}
      {selectedCharacter ? <AdventureCharacterModal character={selectedCharacter} langCode={langCode} onClose={() => setSelectedCharacter(null)} /> : null}
      {selectedDetail ? (
        <AdventureCollectionDetailModal detail={selectedDetail} onClose={() => setSelectedDetail(null)} onRefresh={refreshCollection} />
      ) : null}
    </main>
    </AdventureModuleShell>
  );
}

async function loadCollection(kind: CollectionKind, langCode: string, chapterSlug?: string): Promise<CollectionState> {
  if (kind === "inventory") return { ...EMPTY_STATE, inventory: await adventureService.listInventory() };
  if (kind === "chests") return { ...EMPTY_STATE, chests: await adventureService.listChests() };
  if (kind === "words") return { ...EMPTY_STATE, words: await adventureService.listLearnedWords(langCode) };
  if (kind === "hero") return { ...EMPTY_STATE, hero: await adventureService.getHeroStats() };
  return { ...EMPTY_STATE, characters: await adventureService.listCharacters(chapterSlug) };
}

function renderCollection(
  kind: CollectionKind,
  data: CollectionState,
  lockedItems: LockedItem[],
  onCharacterSelect: (character: ApiAdventureCharacter) => void,
  onDetailSelect: (detail: AdventureCollectionDetail) => void,
  langCode: string,
  now: number,
  wordQuery: string,
  setWordQuery: (query: string) => void,
  heroDisplayName: string,
) {
  if (kind === "inventory") {
    return <InventoryBoard inventory={data.inventory} lockedItems={lockedItems} onDetailSelect={onDetailSelect} />;
  }

  if (kind === "chests") {
    return <ChestBoard chests={data.chests} now={now} onDetailSelect={onDetailSelect} />;
  }

  if (kind === "words") {
    const learnedWords = data.words.filter((word) => word.word_id && word.target && word.native);
    return <WordsBoard words={learnedWords} query={wordQuery} onQueryChange={setWordQuery} onDetailSelect={onDetailSelect} />;
  }

  if (kind === "hero") {
    if (!data.hero) return <StateMessage message={STRINGS.adventure.heroEmpty} />;
    return <HeroPanel displayName={heroDisplayName} hero={data.hero} />;
  }

  const metCharacters = data.characters.filter((character) => character.is_met);
  if (metCharacters.length === 0) {
    return (
      <article className={styles.characterEmptyState}>
        <span className={styles.characterEmptyIcon}>
          <Users size={34} />
        </span>
        <p>{STRINGS.adventure.charactersEmpty}</p>
      </article>
    );
  }

  return (
    <section className={styles.characterGrid}>
      {metCharacters.map((character, index) => (
        <CharacterCard
          character={character}
          index={index}
          key={character.id}
          langCode={langCode}
          onPress={() => onCharacterSelect(character)}
        />
      ))}
    </section>
  );
}

function CharacterCard({
  character,
  index,
  langCode,
  onPress,
}: {
  character: ApiAdventureCharacter;
  index: number;
  langCode: string;
  onPress: () => void;
}) {
  return (
    <button
      className={`${styles.characterCard} ${styles.clickableCard}`}
      onClick={onPress}
      style={{ animationDelay: `${Math.min(index * 45, 260)}ms` }}
      type="button"
    >
      <span className={styles.characterPortrait}>
        <CharacterAvatar
          className={styles.characterImage}
          decorative
          emoji={character.emoji}
          langCode={langCode}
          name={character.name}
          size={88}
          slug={character.slug || getCharacterAvatar(character.name)?.slug}
        />
      </span>
      <span className={styles.characterContent}>
        <strong>{character.name}</strong>
        <span className={styles.characterRole}>{character.role}</span>
        {character.lang_bridge ? <span className={styles.characterStatus}>{STRINGS.adventure.speaksYourLanguage}</span> : null}
      </span>
    </button>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <article className={styles.metric}>
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}

function InventoryBoard({
  inventory,
  lockedItems,
  onDetailSelect,
}: {
  inventory: ApiUserInventoryItem[];
  lockedItems: LockedItem[];
  onDetailSelect: (detail: AdventureCollectionDetail) => void;
}) {
  return (
    <section className={styles.inventoryBoard}>
      {inventory.length === 0 ? (
        <article className={styles.inventoryEmpty}>
          <Backpack size={36} />
          <p>{STRINGS.adventure.bagEmpty}</p>
        </article>
      ) : (
        <div className={styles.inventoryGrid}>
          {inventory.map((entry, index) => (
            <InventoryItemCard
              entry={entry}
              index={index}
              key={entry.id}
              onPress={() => onDetailSelect({ type: "inventory", item: entry })}
            />
          ))}
        </div>
      )}

      {lockedItems.length > 0 ? (
        <section className={styles.lockedSection}>
          <p>{STRINGS.adventure.toDiscover}</p>
          <div className={styles.inventoryGrid}>
            {lockedItems.map((item) => <LockedInventoryCard item={item} key={item.id} />)}
          </div>
        </section>
      ) : null}
    </section>
  );
}

function InventoryItemCard({ entry, index, onPress }: { entry: ApiUserInventoryItem; index: number; onPress: () => void }) {
  const rarity = RARITY_CONFIG[entry.item.rarity];
  return (
    <button
      className={`${styles.inventoryItem} ${entry.is_used ? styles.inventoryItemUsed : ""}`}
      onClick={onPress}
      style={{
        "--item-color": rarity.color,
        "--item-border": rarity.border,
        "--item-glow": rarity.glow,
        "--item-surface": rarity.surface,
        animationDelay: `${Math.min(index * 35, 220)}ms`,
      } as CSSProperties}
      type="button"
    >
      <span className={styles.itemShine} />
      <span className={styles.itemGlow} />
      <span className={styles.itemIcon}>
        {entry.item.emoji}
        {entry.quantity > 1 ? <strong className={styles.itemQuantity}>x{entry.quantity}</strong> : null}
      </span>
      <span className={styles.itemName}>{entry.item.name}</span>
      {entry.item.hp_effect ? <span className={styles.itemSkill}>{STRINGS.adventure.itemHealsHp(entry.item.hp_effect)}</span> : entry.item.skill ? <span className={styles.itemSkill}>{entry.item.skill.emoji} {entry.item.skill.name}</span> : null}
      <span className={styles.itemRarity}>{entry.is_used ? STRINGS.adventure.itemUsed : STRINGS.adventure.itemRarity[entry.item.rarity]}</span>
    </button>
  );
}

function LockedInventoryCard({ item }: { item: LockedItem }) {
  return (
    <article className={styles.lockedInventoryItem}>
      <span className={styles.lockedItemIcon}>
        <span>{item.emoji}</span>
        <i><Lock size={12} /></i>
      </span>
      <span className={styles.itemName}>{item.name}</span>
      <small>{STRINGS.adventure.itemLockedHint(item.word_id ?? item.unlock_hint_word_id)}</small>
      {item.skill ? <em>{item.skill.name}</em> : null}
    </article>
  );
}

function WordsBoard({
  words,
  query,
  onQueryChange,
  onDetailSelect,
}: {
  words: LearnedWord[];
  query: string;
  onQueryChange: (query: string) => void;
  onDetailSelect: (detail: AdventureCollectionDetail) => void;
}) {
  const normalizedQuery = query.trim().toLowerCase();
  const filteredWords = normalizedQuery
    ? words.filter((word) => `${word.target} ${word.native}`.toLowerCase().includes(normalizedQuery))
    : words;

  return (
    <section className={styles.wordsBoard}>
      {words.length > 0 ? (
        <div className={styles.wordSearch}>
          <Search aria-hidden="true" className={styles.wordSearchIcon} size={15} />
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={STRINGS.adventure.wordsSearchPlaceholder}
          />
          {query ? (
            <button aria-label={STRINGS.adventure.clearSearch} className={styles.wordClear} onClick={() => onQueryChange("")} type="button">
              <X aria-hidden="true" size={14} />
            </button>
          ) : null}
        </div>
      ) : null}

      {words.length === 0 ? (
        <article className={styles.wordEmptyState}>
          <BookOpen size={40} />
          <p>{STRINGS.adventure.noWordsYet}</p>
        </article>
      ) : filteredWords.length === 0 ? (
        <article className={styles.wordEmptyState}>
          <Search size={40} />
          <p>{STRINGS.adventure.wordsSearchEmpty(query)}</p>
        </article>
      ) : (
        <div className={styles.wordCards}>
          {filteredWords.map((word) => {
            const native = splitWordNative(word.native);
            const tierKey = getWordTier(word.tier);
            const tier = WORD_TIER_CONFIG[tierKey];
            const tierLabel = STRINGS.adventure.wordTierLabels[tierKey];
            return (
              <button
                className={`${styles.wordCard} ${styles.clickableCard}`}
                key={word.word_id}
                onClick={() => onDetailSelect({ type: "word", word })}
                style={{ "--word-tier-color": tier.color } as CSSProperties}
                type="button"
              >
                <span className={styles.wordTierDot} />
                <strong>{word.target}</strong>
                <p>{native.main}</p>
                {native.hint ? <small>{native.hint}</small> : null}
                <em>{tierLabel}</em>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}

function getWordTier(tier: string): WordTier {
  return tier in WORD_TIER_CONFIG ? (tier as WordTier) : "bronze";
}

function HeroPanel({ displayName, hero }: { displayName: string; hero: HeroStats }) {
  const xpCurrent = Math.max(0, hero.xp - hero.xp_current_level);
  const xpTotal = hero.xp_next_level ? Math.max(1, hero.xp_next_level - hero.xp_current_level) : Math.max(1, hero.xp);
  const xpPct = clampPercent((xpCurrent / xpTotal) * 100);
  const hpPct = clampPercent((hero.hp_current / Math.max(1, hero.hp_max)) * 100);
  const rankName = STRINGS.adventure.heroRankNames[hero.rank.key];
  const rankLabel = STRINGS.adventure.heroRankDisplay(rankName, hero.rank.division);
  const nextRankName = hero.rank.next_key ? STRINGS.adventure.heroRankNames[hero.rank.next_key] : null;
  const rankTotal = hero.rank.progress_next ?? STRINGS.adventure.completedLabel;
  const rankTheme = getHeroRankTheme(hero.rank.key);
  const unlockedSeasons = Math.min(JOURNEY_ITEMS.length, Math.floor(hero.phases_completed / 25));
  const recoveryLabel = hero.next_passive_recovery_at
    ? new Date(hero.next_passive_recovery_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "";
  const xpProgressLabel = `${STRINGS.adventure.heroSkillLevel(hero.level)}, ${STRINGS.adventure.heroXpProgress(xpCurrent, xpTotal)} ${STRINGS.adventure.heroXp}`;
  const hpProgressLabel = `${STRINGS.adventure.heroXpProgress(hero.hp_current, hero.hp_max)} HP`;

  return (
    <section className={styles.heroPanel}>
      {/* Banner de Identidade do Herói */}
      <article className={styles.heroIdentity}>
        <div className={styles.heroProfileInfo}>
          <div className={styles.heroAvatarLarge}>
            <span>{displayName.charAt(0).toUpperCase()}</span>
            <strong className={styles.heroLevelBadge}>{hero.level}</strong>
          </div>
          <div className={styles.heroProfileText}>
            <span className={styles.heroTitleText}>{displayName}</span>
            <small className={styles.heroSubText}>{STRINGS.adventure.heroSkillLevel(hero.level)}</small>
          </div>
        </div>

        {/* Emblema de Rank Isolado */}
        <div 
          className={styles.heroRankEmblem} 
          style={{ 
            "--rank-bg": rankTheme.bg, 
            "--rank-border": rankTheme.border, 
            "--rank-text": rankTheme.text, 
            "--rank-accent": rankTheme.accent, 
            "--rank-soft": rankTheme.soft 
          } as CSSProperties}
        >
          <span className={styles.rankCategory}>{STRINGS.adventure.heroRank}</span>
          <strong className={styles.rankTitle}>{rankLabel}</strong>
          {nextRankName ? <small className={styles.rankNext}>{STRINGS.adventure.heroNextRank(nextRankName)}</small> : null}
          <div className={styles.rankProgressBlock}>
            <span>{STRINGS.adventure.heroRankProgress(hero.rank.progress_current, rankTotal)}</span>
            <i className={styles.rankBar}><b style={{ width: `${hero.rank.progress_pct}%` }} /></i>
          </div>
        </div>
      </article>

      {/* Indicadores de Status (Vida e XP) */}
      <div className={styles.heroGaugesSection}>
        <div className={styles.heroGaugeCard}>
          <div className={styles.gaugeHeader}>
            <div className={styles.gaugeInfoBlock}>
              <span className={styles.gaugeLabel}>{STRINGS.adventure.heroXp}</span>
              <span className={styles.gaugeLevelBadge}>{STRINGS.adventure.heroSkillLevel(hero.level)}</span>
            </div>
            <span className={styles.gaugeValue}>
              {STRINGS.adventure.heroXpProgress(xpCurrent, xpTotal)} {STRINGS.adventure.heroXp}
            </span>
          </div>
          <i className={styles.gaugeBar}><b className={styles.xpBarFill} style={{ width: `${xpPct}%` }} /></i>
        </div>

        <div className={`${styles.heroGaugeCard} ${styles.heroHpGauge}`}>
          <div className={styles.gaugeHeader}>
            <span className={styles.gaugeLabel}>{STRINGS.adventure.heroHp}</span>
            <span className={styles.gaugeValue}>{hpProgressLabel}</span>
          </div>
          <i className={styles.gaugeBar}><b className={styles.hpBarFill} style={{ width: `${hpPct}%` }} /></i>
          {hero.hp_current < hero.hp_max && recoveryLabel ? (
            <span className={styles.hpRecoveryText}>{STRINGS.adventure.heroNextRecovery(recoveryLabel)}</span>
          ) : null}
        </div>
      </div>

      <article className={styles.heroSection}>
        <h2>{STRINGS.adventure.heroPowersTitle}</h2>
        {hero.skills?.length ? (
          <div className={styles.skillList}>
            {hero.skills.map((mastery) => (
              <div className={styles.skillCard} key={mastery.id}>
                <span>{mastery.skill.emoji}</span>
                <div>
                  <strong>{mastery.skill.name}</strong>
                  <small>{STRINGS.adventure.heroSkillUses(mastery.skill.category, mastery.uses_count)}</small>
                </div>
                <em>{STRINGS.adventure.heroSkillLevel(mastery.level)}</em>
              </div>
            ))}
          </div>
        ) : (
          <p className={styles.heroEmptyText}>{STRINGS.adventure.heroNoPowerTitle}</p>
        )}
      </article>

      <article className={styles.heroSection}>
        <h2>{STRINGS.adventure.heroJourneyItemsTitle}</h2>
        <div className={styles.journeyItems}>
          {JOURNEY_ITEMS.map((item, index) => (
            <span className={index < unlockedSeasons ? styles.journeyUnlocked : ""} key={item}>{item}</span>
          ))}
        </div>
      </article>

      <article className={styles.heroSection}>
        <h2>{STRINGS.adventure.heroAchievementsTitle}</h2>
        {hero.achievements.length ? (
          <div className={styles.achievementList}>
            {hero.achievements.map((achievement) => (
              <div className={styles.achievementCard} key={achievement.key}>
                <span>{achievement.emoji}</span>
                <div>
                  <strong>{achievement.label}</strong>
                  <small>{achievement.desc}</small>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className={styles.heroEmptyText}>{STRINGS.adventure.heroNoAchievementTitle}</p>
        )}
      </article>
    </section>
  );
}

function ChestBoard({ chests, now, onDetailSelect }: { chests: ApiUserChest[]; now: number; onDetailSelect: (detail: AdventureCollectionDetail) => void }) {
  const activeChests = chests.filter((chest) => chest.status !== "claimed" && chest.status !== "discarded");
  const slotChests = activeChests
    .filter((chest) => chest.status === "opening" || chest.status === "ready")
    .sort((a, b) => getChestSortTime(a) - getChestSortTime(b))
    .slice(0, OPENING_SLOTS);
  const storedChests = activeChests
    .filter((chest) => chest.status === "stored")
    .sort((a, b) => getChestSortTime(b) - getChestSortTime(a));
  const readyCount = slotChests.filter((chest) => isChestReady(chest, now)).length;

  return (
    <section className={styles.chestBoard}>
      <div className={styles.chestSummary}>
        <Metric label={STRINGS.adventure.chestsStoredMetric} value={String(storedChests.length)} />
        <Metric label={STRINGS.adventure.chestsOpeningMetric} value={String(slotChests.length)} />
        <Metric label={STRINGS.adventure.chestsReadyMetric} value={String(readyCount)} />
      </div>

      <div className={styles.chestSectionHeader}>
        <h2>{STRINGS.adventure.chestsSlotsTitle}</h2>
        <span>{slotChests.length}/{OPENING_SLOTS}</span>
      </div>
      <div className={styles.slotGrid}>
        {Array.from({ length: OPENING_SLOTS }, (_, slot) => {
          const chest = slotChests[slot];
          if (!chest) {
            return (
              <article className={styles.emptyChestSlot} key={slot}>
                <span><Unlock size={24} /></span>
                <strong>{STRINGS.adventure.chestSlotEmpty}</strong>
              </article>
            );
          }
          return <ChestCard chest={chest} key={chest.id} now={now} onPress={() => onDetailSelect({ type: "chest", chest })} />;
        })}
      </div>
      {activeChests.length === 0 ? (
        <article className={styles.chestEmptyState}>
          <Gift size={36} />
          <p>{STRINGS.adventure.chestsEmpty}</p>
        </article>
      ) : null}

      {storedChests.length > 0 ? (
        <>
          <div className={styles.chestSectionHeader}>
            <h2>{STRINGS.adventure.chestsStoredTitle}</h2>
            {slotChests.length >= OPENING_SLOTS ? <span>{STRINGS.adventure.chestsSlotsFull}</span> : null}
          </div>
          <section className={styles.storedGrid}>
            {storedChests.map((chest) => <ChestCard chest={chest} key={chest.id} now={now} onPress={() => onDetailSelect({ type: "chest", chest })} isStored />)}
          </section>
        </>
      ) : null}
    </section>
  );
}

function ChestCard({
  chest,
  now,
  onPress,
  isStored = false,
}: {
  chest: ApiUserChest;
  now: number;
  onPress: () => void;
  isStored?: boolean;
}) {
  const remaining = getChestRemaining(chest, now);
  const ready = isChestReady(chest, now);
  const tier = CHEST_TIER_CONFIG[chest.chest_tier];
  const isOpening = chest.status === "opening" && !ready;
  const chestStyle = {
    "--chest-dark": tier.dark,
    "--chest-mid": tier.mid,
    "--chest-light": tier.light,
    "--chest-border": tier.border,
    "--chest-glow": tier.glow,
  } as CSSProperties;
  const className = [
    styles.chestCard,
    isStored ? styles.storedChestCard : "",
    ready ? styles.readyChestCard : "",
    isOpening ? styles.openingChestCard : "",
  ].filter(Boolean).join(" ");

  const statusLabel = ready
    ? STRINGS.adventure.ready
    : chest.status === "opening"
      ? STRINGS.adventure.chestStatusOpening
      : chest.status === "stored"
        ? STRINGS.adventure.chestStatusStored
        : chest.status;

  return (
    <button className={className} onClick={onPress} style={chestStyle} type="button">
      <span className={styles.chestVisual} aria-hidden="true">
        <span className={styles.chestGlow} />
        <span className={styles.chestLid} />
        <span className={styles.chestBox}>
          <Gift size={22} />
        </span>
      </span>
      <div className={styles.chestBody}>
        <div className={styles.chestTopline}>
          <h2>{STRINGS.adventure.chestTitle(chest.chest_tier)}</h2>
          <em>{statusLabel}</em>
        </div>
        <p>{STRINGS.adventure.phaseScore(chest.phase_number, chest.phase_score)}</p>
        <div className={styles.chestTimer}>
          {ready ? <CheckCircle2 size={15} /> : chest.status === "opening" ? <Timer size={15} /> : <Unlock size={15} />}
          <span>{ready ? STRINGS.adventure.chestReadyToClaim : chest.status === "opening" ? remaining : STRINGS.adventure.chestStoredForLater}</span>
        </div>
        {chest.status === "opening" ? <span className={styles.chestProgress}><i style={{ width: `${getChestProgress(chest, now)}%` }} /></span> : null}
      </div>
    </button>
  );
}

function getChestRemaining(chest: ApiUserChest, now: number) {
  if (!chest.unlock_at) return STRINGS.adventure.chestsOpeningMetric;
  const remainingMs = Math.max(0, new Date(chest.unlock_at).getTime() - now);
  const minutes = Math.floor(remainingMs / 60000);
  const seconds = Math.floor((remainingMs % 60000) / 1000);
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function getChestProgress(chest: ApiUserChest, now: number) {
  if (!chest.started_at || !chest.unlock_at) return 0;
  const startedAt = new Date(chest.started_at).getTime();
  const unlockAt = new Date(chest.unlock_at).getTime();
  return Math.min(100, Math.max(0, ((now - startedAt) / Math.max(1, unlockAt - startedAt)) * 100));
}

function isChestReady(chest: ApiUserChest, now: number) {
  const unlockAt = chest.unlock_at;
  return chest.is_ready || chest.status === "ready" || (chest.status === "opening" && unlockAt != null && new Date(unlockAt).getTime() <= now);
}

function getChestSortTime(chest: ApiUserChest) {
  const date = chest.unlock_at ?? chest.started_at ?? chest.claimed_at ?? chest.created_at;
  return date ? new Date(date).getTime() : 0;
}

function clampPercent(value: number) {
  return Math.min(100, Math.max(0, Math.round(value)));
}

function splitWordNative(native: string) {
  const separator = native.includes(" — ") ? " — " : native.includes(" â€” ") ? " â€” " : "";
  if (!separator) return { main: native, hint: "" };
  const [main, ...rest] = native.split(separator);
  return { main, hint: rest.join(separator) };
}

function StateMessage({ message }: { message: string }) {
  return <p className={styles.state}>{message}</p>;
}

function getCount(kind: CollectionKind, data: CollectionState) {
  if (kind === "inventory") return String(data.inventory.length);
  if (kind === "chests") return String(data.chests.length);
  if (kind === "words") return String(data.words.length);
  if (kind === "characters") return STRINGS.adventure.charactersFoundCount(data.characters.filter((character) => character.is_met).length);
  if (!data.hero) return "0";
  return `${STRINGS.adventure.heroLevel} ${data.hero.level}`;
}




