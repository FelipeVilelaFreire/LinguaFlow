import { Link } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Href } from "expo-router";
import { Animated, Easing, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { STRINGS, adventureService, authService, getAdventureColors, getCharacterAvatar, getHeroRankTheme, useActiveGoal } from "@linguaflow/shared-core";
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
import {
  AdventureCharacterModal,
  AdventureCollectionDetailModal,
} from "@/src/components/modals";
import type {
  AdventureCollectionDetail,
  LearnedWord,
} from "@/src/components/modals";
import { CharacterAvatar } from "@/src/components/shared";
import { styles } from "./AdventureCollectionScreen.styles";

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

const RARITY_CONFIG: Record<ItemRarity, { color: string; border: string; surface: string }> = {
  comum: { color: "#94a3b8", border: "#94a3b840", surface: "rgba(148,163,184,0.16)" },
  raro: { color: "#60a5fa", border: "#60a5fa45", surface: "rgba(96,165,250,0.18)" },
  epico: { color: "#c084fc", border: "#c084fc55", surface: "rgba(192,132,252,0.22)" },
  lendario: { color: "#fbbf24", border: "#fbbf2465", surface: "rgba(251,191,36,0.22)" },
  mitico: { color: "#22d3ee", border: "#22d3ee70", surface: "rgba(34,211,238,0.24)" },
};

const CHEST_TIER_CONFIG: Record<ItemRarity, { dark: string; mid: string; light: string; border: string; glow: string }> = {
  comum: { dark: "#5b6573", mid: "#7f8a99", light: "#c7d2e1", border: "#c7d2e166", glow: "#94a3b866" },
  raro: { dark: "#174f89", mid: "#256fb4", light: "#7dd3fc", border: "#7dd3fc78", glow: "#60a5fa73" },
  epico: { dark: "#55308f", mid: "#805ad5", light: "#d8b4fe", border: "#d8b4fe82", glow: "#c084fc78" },
  lendario: { dark: "#925f12", mid: "#d48a13", light: "#fde68a", border: "#fde68a8c", glow: "#fbbf2480" },
  mitico: { dark: "#0f5f75", mid: "#0f9fba", light: "#99f6e4", border: "#99f6e48c", glow: "#22d3ee8a" },
};

const WORD_TIER_CONFIG: Record<WordTier, { color: string; surface: string; border: string }> = {
  bronze: { color: "#cd7f32", surface: "rgba(205,127,50,0.15)", border: "rgba(205,127,50,0.35)" },
  prata: { color: "#a8a9ad", surface: "rgba(168,169,173,0.15)", border: "rgba(168,169,173,0.35)" },
  ouro: { color: "#f59e0b", surface: "rgba(245,158,11,0.15)", border: "rgba(245,158,11,0.35)" },
  diamante: { color: "#38bdf8", surface: "rgba(56,189,248,0.15)", border: "rgba(56,189,248,0.35)" },
  esmeralda: { color: "#34d399", surface: "rgba(52,211,153,0.15)", border: "rgba(52,211,153,0.35)" },
};

const TABS: Array<{ href: Href; kind: CollectionKind | "hub" | "map"; label: string }> = [
  { href: "/(tabs)/adventure" as Href, kind: "hub", label: STRINGS.adventure.title },
  { href: "/adventure/map" as Href, kind: "map", label: STRINGS.adventure.mapTitle },
  { href: "/adventure/inventory" as Href, kind: "inventory", label: STRINGS.adventure.inventory },
  { href: "/adventure/chests" as Href, kind: "chests", label: STRINGS.adventure.chests },
  { href: "/adventure/words" as Href, kind: "words", label: STRINGS.adventure.words },
  { href: "/adventure/hero" as Href, kind: "hero", label: STRINGS.adventure.hero },
  { href: "/adventure/characters" as Href, kind: "characters", label: STRINGS.adventure.characters },
];

const TITLES: Record<CollectionKind, { eyebrow: string; title: string; subtitle: string }> = {
  inventory: { eyebrow: STRINGS.adventure.inventoryEyebrow, title: STRINGS.adventure.inventory, subtitle: STRINGS.adventure.inventorySubtitle },
  chests: { eyebrow: STRINGS.adventure.chestsEyebrow, title: STRINGS.adventure.chests, subtitle: STRINGS.adventure.chestsSubtitle },
  words: { eyebrow: STRINGS.adventure.wordsEyebrow, title: STRINGS.adventure.wordsLearned, subtitle: STRINGS.adventure.wordsSubtitle },
  hero: { eyebrow: STRINGS.adventure.heroEyebrow, title: STRINGS.adventure.hero, subtitle: STRINGS.adventure.heroSubtitle },
  characters: { eyebrow: STRINGS.adventure.charactersEyebrow, title: STRINGS.adventure.characters, subtitle: STRINGS.adventure.charactersSubtitle },
};

const JOURNEY_ITEMS = ["T1", "T2", "T3", "T4", "T5"];

export function AdventureCollectionScreen({ kind }: { kind: CollectionKind }) {
  const { goal } = useActiveGoal();
  const langCode = goal?.target_language?.code ?? "ES";
  const theme = getAdventureColors(langCode, "dark");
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
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [kind]);

  async function refreshCollection() {
    setData(await loadCollection(kind, langCode, chapterSlug));
  }

  const title = TITLES[kind];
  const count = useMemo(() => getCount(kind, data), [kind, data]);

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.bgFrom }]} contentContainerStyle={styles.content}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabs}>
        {TABS.map((tab) => (
          <Link key={tab.kind} href={tab.href} style={[styles.tab, tab.kind === kind ? styles.activeTab : null]}>
            {tab.label}
          </Link>
        ))}
      </ScrollView>

      {kind !== "hero" ? <View style={styles.header}>
        <View style={styles.headerText}>
          {kind === "characters" ? <Text style={styles.eyebrow}>{title.eyebrow}</Text> : null}
          <Text style={styles.title}>{title.title}</Text>
          <Text style={styles.subtitle}>{kind === "characters" ? count : title.subtitle}</Text>
        </View>
        {kind !== "characters" ? <Text style={styles.count}>{count}</Text> : null}
      </View> : null}

      {loading ? <StateMessage message={STRINGS.adventure.loading} /> : null}
      {error ? <StateMessage message={error} /> : null}
      {chaptersLoading ? <StateMessage message={STRINGS.adventure.loading} /> : null}
      {chaptersError ? <StateMessage message={chaptersError} /> : null}
      {!loading && !error && !chaptersLoading && !chaptersError ? renderCollection(kind, data, lockedItems, setSelectedCharacter, setSelectedDetail, now, langCode, wordQuery, setWordQuery, heroDisplayName) : null}
      <AdventureCharacterModal character={selectedCharacter} langCode={langCode} onClose={() => setSelectedCharacter(null)} />
      <AdventureCollectionDetailModal detail={selectedDetail} onClose={() => setSelectedDetail(null)} onRefresh={refreshCollection} />
    </ScrollView>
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
  now: number,
  langCode: string,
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
      <View style={styles.characterEmptyState}>
        <Text style={styles.emptyChestIcon}>[]</Text>
        <Text style={styles.wordEmptyText}>{STRINGS.adventure.charactersEmpty}</Text>
      </View>
    );
  }

  return (
    <View style={styles.characterGrid}>
      {metCharacters.map((character) => (
        <CharacterCard
          character={character}
          key={character.id}
          langCode={langCode}
          onPress={() => onCharacterSelect(character)}
        />
      ))}
    </View>
  );
}

function CharacterCard({
  character,
  langCode,
  onPress,
}: {
  character: ApiAdventureCharacter;
  langCode: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={({ pressed }) => [styles.characterCard, styles.pressableCard, pressed ? styles.pressedCard : null]}
      onPress={onPress}
    >
      <CharacterAvatar
        decorative
        emoji={character.emoji}
        langCode={langCode}
        name={character.name}
        size={68}
        slug={character.slug || getCharacterAvatar(character.name)?.slug}
        style={styles.characterPortrait}
      />
      <View style={styles.characterText}>
        <Text style={styles.characterName}>{character.name}</Text>
        <Text style={styles.characterRole}>{character.role}</Text>
        {character.lang_bridge ? <Text style={styles.characterStatus}>{STRINGS.adventure.speaksYourLanguage}</Text> : null}
      </View>
    </Pressable>
  );
}

function ItemCard({
  emoji,
  title,
  detail,
  meta,
  onPress,
}: {
  emoji: string;
  title: string;
  detail: string;
  meta: string;
  onPress?: () => void;
}) {
  const content = (
    <>
      <Text style={styles.emoji}>{emoji}</Text>
      <View style={styles.cardText}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDetail}>{detail}</Text>
        <Text style={styles.meta}>{meta}</Text>
      </View>
    </>
  );

  if (onPress) {
    return (
      <Pressable style={({ pressed }) => [styles.card, styles.pressableCard, pressed ? styles.pressedCard : null]} onPress={onPress}>
        {content}
      </Pressable>
    );
  }

  return <View style={styles.card}>{content}</View>;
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
    <View style={styles.inventoryBoard}>
      {inventory.length === 0 ? (
        <View style={styles.inventoryEmpty}>
          <Text style={styles.emptyChestIcon}>[]</Text>
          <Text style={styles.state}>{STRINGS.adventure.bagEmpty}</Text>
        </View>
      ) : (
        <View style={styles.inventoryGrid}>
          {inventory.map((entry) => <InventoryItemCard entry={entry} key={entry.id} onPress={() => onDetailSelect({ type: "inventory", item: entry })} />)}
        </View>
      )}

      {lockedItems.length > 0 ? (
        <View style={styles.lockedSection}>
          <Text style={styles.lockedSectionTitle}>{STRINGS.adventure.toDiscover}</Text>
          <View style={styles.inventoryGrid}>
            {lockedItems.map((item) => <LockedInventoryCard item={item} key={item.id} />)}
          </View>
        </View>
      ) : null}
    </View>
  );
}

function InventoryItemCard({ entry, onPress }: { entry: ApiUserInventoryItem; onPress: () => void }) {
  const rarity = RARITY_CONFIG[entry.item.rarity];
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.inventoryItem,
        { backgroundColor: rarity.surface, borderColor: rarity.border, shadowColor: rarity.color },
        entry.is_used ? styles.inventoryItemUsed : null,
        pressed ? styles.pressedCard : null,
      ]}
    >
      <View style={styles.inventoryIconWrap}>
        <Text style={[styles.inventoryIcon, { borderColor: rarity.border }]}>{entry.item.emoji}</Text>
        {entry.quantity > 1 ? <Text style={styles.inventoryQuantity}>x{entry.quantity}</Text> : null}
      </View>
      <Text style={styles.inventoryName} numberOfLines={1}>{entry.item.name}</Text>
      {entry.item.hp_effect ? <Text style={styles.inventorySkill} numberOfLines={1}>{STRINGS.adventure.itemHealsHp(entry.item.hp_effect)}</Text> : entry.item.skill ? <Text style={styles.inventorySkill} numberOfLines={1}>{entry.item.skill.emoji} {entry.item.skill.name}</Text> : null}
      <Text style={[styles.inventoryRarity, { borderColor: rarity.border, color: rarity.color }]}>
        {entry.is_used ? STRINGS.adventure.itemUsed : STRINGS.adventure.itemRarity[entry.item.rarity]}
      </Text>
    </Pressable>
  );
}

function LockedInventoryCard({ item }: { item: LockedItem }) {
  return (
    <View style={styles.lockedInventoryItem}>
      <Text style={styles.lockedInventoryIcon}>{item.emoji}</Text>
      <Text style={styles.inventoryName} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.lockedHint}>{STRINGS.adventure.itemLockedHint(item.word_id ?? item.unlock_hint_word_id)}</Text>
      {item.skill ? <Text style={styles.lockedHint} numberOfLines={1}>{item.skill.name}</Text> : null}
    </View>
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
    <View style={styles.wordsBoard}>
      {words.length > 0 ? (
        <View style={styles.wordSearchRow}>
          <Text style={styles.wordSearchIcon}>Aa</Text>
          <TextInput
            style={styles.wordSearch}
            value={query}
            onChangeText={onQueryChange}
            placeholder={STRINGS.adventure.wordsSearchPlaceholder}
            placeholderTextColor="rgba(255,255,255,0.52)"
          />
          {query ? (
            <Pressable accessibilityLabel={STRINGS.adventure.clearSearch} hitSlop={10} onPress={() => onQueryChange("")}>
              <Text style={styles.wordClearText}>x</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}
      {words.length === 0 ? (
        <View style={styles.wordEmptyState}>
          <Text style={styles.wordEmptyIcon}>Aa</Text>
          <Text style={styles.wordEmptyText}>{STRINGS.adventure.noWordsYet}</Text>
        </View>
      ) : filteredWords.length === 0 ? (
        <View style={styles.wordEmptyState}>
          <Text style={styles.wordEmptyIcon}>Aa</Text>
          <Text style={styles.wordEmptyText}>{STRINGS.adventure.wordsSearchEmpty(query)}</Text>
        </View>
      ) : filteredWords.map((word) => {
        const native = splitWordNative(word.native);
        const tierKey = getWordTier(word.tier);
        const tier = WORD_TIER_CONFIG[tierKey];
        const tierLabel = STRINGS.adventure.wordTierLabels[tierKey];
        return (
          <Pressable key={word.word_id} style={({ pressed }) => [styles.wordCard, styles.pressableCard, pressed ? styles.pressedCard : null]} onPress={() => onDetailSelect({ type: "word", word })}>
            <Text style={[styles.wordTierDot, { backgroundColor: tier.color, shadowColor: tier.color, color: tier.color }]}> </Text>
            <Text style={styles.wordTarget}>{word.target}</Text>
            <Text style={styles.wordNative}>{native.main}</Text>
            {native.hint ? <Text style={styles.wordHint}>{native.hint}</Text> : null}
            <Text style={[styles.wordTier, { backgroundColor: tier.surface, borderColor: tier.border, color: tier.color }]}>{tierLabel}</Text>
          </Pressable>
        );
      })}
    </View>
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
  const xpProgressLabel = `${STRINGS.adventure.heroXpProgress(xpCurrent, xpTotal)} ${STRINGS.adventure.heroXp}`;
  const hpProgressLabel = `${STRINGS.adventure.heroXpProgress(hero.hp_current, hero.hp_max)} HP`;

  return (
    <View style={styles.heroPanel}>
      <View style={styles.heroIdentity}>
        <View style={styles.heroIntroLine}>
          <View style={styles.heroAvatar}>
            <Text style={styles.heroAvatarLetter}>{displayName.charAt(0).toUpperCase()}</Text>
            <Text style={styles.heroAvatarLevel}>{hero.level}</Text>
          </View>
          <View style={styles.heroIntroText}>
            <Text style={styles.heroIntroName}>{displayName}</Text>
            <Text style={styles.heroIntroLevel}>{STRINGS.adventure.heroSkillLevel(hero.level)}</Text>
          </View>
        </View>
        <View style={styles.heroStatsRow}>
          <View style={styles.heroOverviewCard}>
            <Text style={styles.heroOverviewLabel}>{STRINGS.adventure.heroXp}</Text>
            <Text style={styles.heroOverviewValue}>{xpProgressLabel}</Text>
            <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${xpPct}%` }]} /></View>
          </View>

          <View style={[styles.heroRankTrack, { borderColor: rankTheme.accent, shadowColor: rankTheme.accent }]}>
            <View style={styles.heroRankText}>
              <Text style={styles.heroRankLabel}>{STRINGS.adventure.heroRank}</Text>
              <Text style={styles.heroRankValue}>{rankLabel}</Text>
              {nextRankName ? <Text style={styles.heroRankHint}>{STRINGS.adventure.heroNextRank(nextRankName)}</Text> : null}
            </View>
            <Text style={styles.heroRankProgress}>{STRINGS.adventure.heroRankProgress(hero.rank.progress_current, rankTotal)}</Text>
            <View style={styles.progressTrack}><View style={[styles.progressFill, { backgroundColor: rankTheme.accent, width: `${hero.rank.progress_pct}%` }]} /></View>
          </View>

          <View style={styles.heroOverviewCard}>
            <Text style={styles.heroOverviewLabel}>{STRINGS.adventure.heroHp}</Text>
            <Text style={styles.heroOverviewValue}>{hpProgressLabel}</Text>
            <View style={styles.progressTrack}><View style={[styles.progressFillHp, { width: `${hpPct}%` }]} /></View>
            {hero.hp_current < hero.hp_max && recoveryLabel ? (
              <Text style={styles.heroRecoveryText}>{STRINGS.adventure.heroNextRecovery(recoveryLabel)}</Text>
            ) : null}
          </View>
        </View>
      </View>

      <HeroSection title={STRINGS.adventure.heroPowersTitle}>
        {hero.skills?.length ? hero.skills.map((mastery) => (
          <View style={styles.skillCard} key={mastery.id}>
            <Text style={styles.skillEmoji}>{mastery.skill.emoji}</Text>
            <View style={styles.skillText}>
              <Text style={styles.skillTitle}>{mastery.skill.name}</Text>
              <Text style={styles.heroMuted}>{STRINGS.adventure.heroSkillUses(mastery.skill.category, mastery.uses_count)}</Text>
            </View>
            <Text style={styles.skillBadge}>{STRINGS.adventure.heroSkillLevel(mastery.level)}</Text>
          </View>
        )) : <Text style={styles.heroEmptyText}>{STRINGS.adventure.heroNoPowerTitle}</Text>}
      </HeroSection>

      <HeroSection title={STRINGS.adventure.heroJourneyItemsTitle}>
        <View style={styles.journeyItems}>
          {JOURNEY_ITEMS.map((item, index) => (
            <Text key={item} style={[styles.journeyItem, index < unlockedSeasons ? styles.journeyUnlocked : null]}>{item}</Text>
          ))}
        </View>
      </HeroSection>

      <HeroSection title={STRINGS.adventure.heroAchievementsTitle}>
        {hero.achievements.length ? hero.achievements.map((achievement) => (
          <View style={styles.achievementCard} key={achievement.key}>
            <Text style={styles.skillEmoji}>{achievement.emoji}</Text>
            <View style={styles.skillText}>
              <Text style={styles.skillTitle}>{achievement.label}</Text>
              <Text style={styles.heroMuted}>{achievement.desc}</Text>
            </View>
          </View>
        )) : <Text style={styles.heroEmptyText}>{STRINGS.adventure.heroNoAchievementTitle}</Text>}
      </HeroSection>
    </View>
  );
}

function HeroSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.heroSection}>
      <Text style={styles.heroSectionTitle}>{title}</Text>
      <View style={styles.heroSectionBody}>{children}</View>
    </View>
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
  const claimedChests = chests
    .filter((chest) => chest.status === "claimed")
    .sort((a, b) => getChestSortTime(b) - getChestSortTime(a))
    .slice(0, 6);
  const readyCount = slotChests.filter((chest) => isChestReady(chest, now)).length;
  const hasActiveChests = activeChests.length > 0;

  return (
    <View style={styles.chestBoard}>
      <View style={styles.chestSummary}>
        <Metric label={STRINGS.adventure.chestsStoredMetric} value={String(storedChests.length)} />
        <Metric label={STRINGS.adventure.chestsOpeningMetric} value={String(slotChests.length)} />
        <Metric label={STRINGS.adventure.chestsReadyMetric} value={String(readyCount)} />
      </View>
      <SectionHeader title={STRINGS.adventure.chestsSlotsTitle} meta={`${slotChests.length}/${OPENING_SLOTS}`} />
      {Array.from({ length: OPENING_SLOTS }, (_, slot) => {
        const chest = slotChests[slot];
        if (!chest) {
          return (
            <View key={slot} style={styles.emptyChestSlot}>
              <Text style={styles.emptyChestIcon}>â–¡</Text>
              <Text style={styles.meta}>{STRINGS.adventure.chestSlotEmpty}</Text>
            </View>
          );
        }
        return <ChestCard chest={chest} key={chest.id} now={now} onPress={() => onDetailSelect({ type: "chest", chest })} />;
      })}
      {!hasActiveChests ? (
        <View style={styles.chestEmptyState}>
          <Text style={styles.emptyChestIcon}>[]</Text>
          <Text style={styles.meta}>{STRINGS.adventure.chestsEmpty}</Text>
        </View>
      ) : null}
      {storedChests.length > 0 ? (
        <>
          <SectionHeader title={STRINGS.adventure.chestsStoredTitle} meta={slotChests.length >= OPENING_SLOTS ? STRINGS.adventure.chestsSlotsFull : ""} />
          {storedChests.map((chest) => <ChestCard chest={chest} key={chest.id} now={now} onPress={() => onDetailSelect({ type: "chest", chest })} />)}
        </>
      ) : null}
      {claimedChests.length > 0 ? (
        <>
          <SectionHeader title={STRINGS.adventure.chestAlreadyClaimed} meta="" />
          {claimedChests.map((chest) => <ChestCard chest={chest} key={chest.id} now={now} onPress={() => onDetailSelect({ type: "chest", chest })} />)}
        </>
      ) : null}
    </View>
  );
}

function SectionHeader({ title, meta }: { title: string; meta: string }) {
  return (
    <View style={styles.chestSectionHeader}>
      <Text style={styles.chestSectionTitle}>{title}</Text>
      {meta ? <Text style={styles.chestSectionMeta}>{meta}</Text> : null}
    </View>
  );
}

function ChestCard({ chest, now, onPress }: { chest: ApiUserChest; now: number; onPress: () => void }) {
  const ready = isChestReady(chest, now);
  const tier = CHEST_TIER_CONFIG[chest.chest_tier];
  const opening = chest.status === "opening" && !ready;
  return (
    <Pressable
      style={({ pressed }) => [
        styles.chestCard,
        { borderColor: ready || opening ? tier.border : undefined, shadowColor: ready ? tier.glow : "#000" },
        ready ? styles.readyChestCard : null,
        pressed ? styles.pressedCard : null,
      ]}
      onPress={onPress}
    >
      <ChestVisual tier={tier} ready={ready} opening={opening} />
      <View style={styles.cardText}>
        <View style={styles.chestTopline}>
          <Text style={styles.cardTitle}>{STRINGS.adventure.chestTitle(chest.chest_tier)}</Text>
          <Text style={styles.chestStatus}>{ready ? STRINGS.adventure.ready : chest.status}</Text>
        </View>
        <Text style={styles.cardDetail}>{STRINGS.adventure.phaseScore(chest.phase_number, chest.phase_score)}</Text>
        <Text style={styles.chestTimerText}>{ready ? STRINGS.adventure.chestReadyToClaim : chest.status === "opening" ? getChestRemaining(chest, now) : STRINGS.adventure.chestStoredForLater}</Text>
        {chest.status === "opening" ? <View style={styles.chestProgress}><View style={[styles.chestProgressFill, { backgroundColor: tier.light, width: `${getChestProgress(chest, now)}%` }]} /></View> : null}
      </View>
    </Pressable>
  );
}

function ChestVisual({
  tier,
  ready,
  opening,
}: {
  tier: { dark: string; mid: string; light: string; border: string; glow: string };
  ready: boolean;
  opening: boolean;
}) {
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!ready && !opening) {
      pulse.stopAnimation();
      pulse.setValue(0);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: ready ? 620 : 760,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: ready ? 620 : 760,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opening, pulse, ready]);

  const lift = pulse.interpolate({ inputRange: [0, 1], outputRange: [0, ready ? -7 : -2] });
  const glowScale = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.92, ready ? 1.18 : 1] });
  const boxScale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, ready ? 1.04 : 1.01] });

  return (
    <View style={styles.chestVisual}>
      <Animated.View style={[styles.chestGlow, { backgroundColor: tier.glow, transform: [{ scale: glowScale }] }]} />
      <Animated.View
        style={[
          styles.chestLid,
          { backgroundColor: tier.mid, borderColor: tier.border, transform: [{ translateY: lift }] },
        ]}
      />
      <Animated.View
        style={[
          styles.chestBox,
          { backgroundColor: tier.dark, borderColor: tier.border, transform: [{ scale: boxScale }] },
        ]}
      >
        <View style={[styles.chestBand, { backgroundColor: tier.light }]} />
        <Text style={[styles.chestGlyph, { color: tier.light }]}>*</Text>
      </Animated.View>
    </View>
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

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metric}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
    </View>
  );
}


function StateMessage({ message }: { message: string }) {
  return <Text style={styles.state}>{message}</Text>;
}

function getCount(kind: CollectionKind, data: CollectionState) {
  if (kind === "inventory") return String(data.inventory.length);
  if (kind === "chests") return String(data.chests.length);
  if (kind === "words") return String(data.words.length);
  if (kind === "characters") return STRINGS.adventure.charactersFoundCount(data.characters.filter((character) => character.is_met).length);
  if (!data.hero) return "0";
  return `${STRINGS.adventure.heroLevel} ${data.hero.level}`;
}
