"use client";

import { ROUTES, STRINGS, getAdventureColors, getAdventureThemeVars } from "@linguaflow/shared-core";
import type { AdventureQACatalog, AdventureQAChestTier, AdventureQALanguage, AdventureQAPhase, ItemRarity } from "@linguaflow/shared-core";
import { useAdventureQACatalog } from "@linguaflow/shared-core/hooks/adventure";
import { AlertTriangle, Archive, Box, CheckCircle2, Database, Gem, Gift, PackageOpen, Search, Star, Swords, Trophy, Wrench } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import runnerStyles from "../AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.module.css";
import styles from "./AdventureQAScreen.module.css";

type LanguageFilter = "" | "ES" | "DE" | "IT";
type PhaseFilter = "all" | "chests" | "bosses" | "itemMoments" | "skillChecks" | "warnings";
type SpoilerMode = "hidden" | "technical" | "full";
type SimulationMode = "complete" | "chest" | "item";
type ChestPreviewState = "closed" | "opening" | "opened";
type PreviewRarity = ItemRarity | string;

const LANGUAGE_OPTIONS: LanguageFilter[] = ["", "ES", "DE", "IT"];
const FILTERS: PhaseFilter[] = ["all", "chests", "bosses", "itemMoments", "skillChecks", "warnings"];
const SPOILER_MODES: SpoilerMode[] = ["hidden", "technical", "full"];

export function AdventureQAScreen() {
  const [language, setLanguage] = useState<LanguageFilter>("");
  const [filter, setFilter] = useState<PhaseFilter>("all");
  const [spoilerMode, setSpoilerMode] = useState<SpoilerMode>("technical");
  const [simulationMode, setSimulationMode] = useState<SimulationMode>("chest");
  const [chestPreviewState, setChestPreviewState] = useState<ChestPreviewState>("closed");
  const [selectedChestTier, setSelectedChestTier] = useState<PreviewRarity>("comum");
  const [selectedItemRarity, setSelectedItemRarity] = useState<PreviewRarity>("comum");
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const { catalog, isLoading, error } = useAdventureQACatalog(language || undefined);
  const qa = STRINGS.adventure.qa;

  const phases = useMemo(() => {
    if (!catalog) return [];
    return catalog.languages.flatMap((entry) =>
      entry.phases.map((phase) => ({ language: entry, phase })),
    );
  }, [catalog]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return phases.filter(({ language: entry, phase }) => {
      if (!matchesFilter(phase, filter)) return false;
      if (!normalized) return true;
      const haystack = [
        entry.code,
        entry.label,
        phase.title,
        phase.phase_type,
        phase.scenario_slug,
        ...phase.key_words,
        ...phase.word_ids,
        ...phase.characters,
        ...phase.boss_reward_slugs,
        ...phase.sections.flatMap((section) => [
          section.section_type,
          ...section.reward_item_slugs,
          ...section.item_tags,
          ...section.skills,
          ...Object.keys(section.step_kinds),
        ]),
      ].join(" ").toLowerCase();
      return haystack.includes(normalized);
    });
  }, [filter, phases, query]);

  const selected = useMemo(() => {
    if (filtered.length === 0) return null;
    return filtered.find(({ language: entry, phase }) => selectedKey === phaseKey(entry, phase)) ?? filtered[0];
  }, [filtered, selectedKey]);

  const currentLangCode = selected?.language.code ?? (language || "ES");
  const themeStyle = getAdventureThemeVars(getAdventureColors(currentLangCode, "dark")) as CSSProperties;

  useEffect(() => {
    if (!selected && filtered[0]) {
      setSelectedKey(phaseKey(filtered[0].language, filtered[0].phase));
    }
  }, [filtered, selected]);

  useEffect(() => {
    if (!selected) return;
    const nextTier = selected.phase.chest_tier || (selected.phase.is_boss ? "lendario" : "comum");
    setSelectedChestTier(nextTier);
  }, [selected?.language.code, selected?.phase.number]);

  function runSimulation(entry: AdventureQALanguage, phase: AdventureQAPhase, mode: SimulationMode) {
    setSelectedKey(phaseKey(entry, phase));
    setSimulationMode(mode);
    setChestPreviewState(mode === "chest" ? "closed" : "opened");
    setSelectedChestTier(phase.chest_tier || (phase.is_boss ? "lendario" : "comum"));
  }

  return (
    <main className={styles.page} style={themeStyle}>
      <header className={styles.header}>
        <div>
          <span className={styles.eyebrow}><Database size={15} />{qa.eyebrow}</span>
          <h1>{qa.title}</h1>
          <p>{qa.subtitle}</p>
        </div>
        <Link className={styles.backLink} href={ROUTES.adventure}>
          {STRINGS.adventure.exit}
        </Link>
      </header>

      <section className={styles.toolbar}>
        <label className={styles.searchBox}>
          <Search size={17} />
          <input
            placeholder={qa.searchPlaceholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>

        <div className={styles.controlGroup} aria-label={qa.languageLabel}>
          {LANGUAGE_OPTIONS.map((code) => (
            <button
              className={language === code ? styles.activePill : styles.pill}
              key={code || "all"}
              onClick={() => setLanguage(code)}
              type="button"
            >
              {code || qa.allLanguages}
            </button>
          ))}
        </div>

        <div className={styles.controlGroup} aria-label={qa.spoilerMode}>
          {SPOILER_MODES.map((mode) => (
            <button
              className={spoilerMode === mode ? styles.activePill : styles.pill}
              key={mode}
              onClick={() => setSpoilerMode(mode)}
              type="button"
            >
              {spoilerLabel(mode)}
            </button>
          ))}
        </div>
      </section>

      <section className={styles.filterRow}>
        {FILTERS.map((item) => (
          <button
            className={filter === item ? styles.activeFilter : styles.filterButton}
            key={item}
            onClick={() => setFilter(item)}
            type="button"
          >
            {filterLabel(item)}
          </button>
        ))}
      </section>

      {isLoading ? <State message={STRINGS.adventure.loading} /> : null}
      {error ? <State message={error} /> : null}
      {!isLoading && !error && !catalog ? <State message={qa.empty} /> : null}

      {catalog ? (
        <>
          <MetricGrid catalog={catalog} />
          <section className={styles.simulatorGrid}>
            <section className={styles.simulatorPanel}>
              <SimulatorPreview
                chestState={chestPreviewState}
                chestTier={selectedChestTier}
                itemRarity={selectedItemRarity}
                mode={simulationMode}
                onChestStateChange={setChestPreviewState}
                onChestTierChange={(tier) => {
                  setSelectedChestTier(tier);
                  setChestPreviewState("closed");
                }}
                onItemRarityChange={(rarity) => {
                  setSelectedItemRarity(rarity);
                  if (simulationMode === "chest") setChestPreviewState("closed");
                }}
                selection={selected}
                chestRules={catalog.chest_rules}
                onModeChange={(mode) => {
                  setSimulationMode(mode);
                  setChestPreviewState(mode === "chest" ? "closed" : "opened");
                }}
              />
            </section>

            <section className={styles.phaseList}>
              {filtered.length === 0 ? <State message={qa.empty} /> : null}
              {filtered.map(({ language: entry, phase }) => (
                <PhaseCard
                  key={`${entry.code}-${phase.number}`}
                  language={entry}
                  onRun={runSimulation}
                  phase={phase}
                  selected={selectedKey === phaseKey(entry, phase)}
                  spoilerMode={spoilerMode}
                />
              ))}
            </section>
          </section>
        </>
      ) : null}
    </main>
  );
}

function SimulatorPreview({
  chestState,
  chestTier,
  chestRules,
  itemRarity,
  mode,
  onChestStateChange,
  onChestTierChange,
  onItemRarityChange,
  onModeChange,
  selection,
}: {
  chestState: ChestPreviewState;
  chestTier: PreviewRarity;
  chestRules: AdventureQACatalog["chest_rules"];
  itemRarity: PreviewRarity;
  mode: SimulationMode;
  onChestStateChange: (state: ChestPreviewState) => void;
  onChestTierChange: (tier: PreviewRarity) => void;
  onItemRarityChange: (rarity: PreviewRarity) => void;
  onModeChange: (mode: SimulationMode) => void;
  selection: { language: AdventureQALanguage; phase: AdventureQAPhase } | null;
}) {
  const qa = STRINGS.adventure.qa;
  if (!selection) {
    return (
      <article className={styles.previewEmpty}>
        <PackageOpen size={32} />
        <p>{qa.previewEmpty}</p>
      </article>
    );
  }

  const { language, phase } = selection;
  const simulatedChestCount = Math.max(phase.chest_count, phase.is_boss ? 4 : phase.number % 5 === 0 ? 2 : 1);
  const itemSlug = phase.boss_reward_slugs[0] || firstRewardSlug(phase) || "item_preview";
  const tiers = chestRules.tiers.length > 0 ? chestRules.tiers : fallbackChestTiers();
  const selectedTierRules = tiers.find((tier) => tier.tier === chestTier) ?? tiers[0];
  const rarityOptions = Object.keys(selectedTierRules?.drop_rates ?? {});
  const visibleRarities = rarityOptions.length > 0 ? rarityOptions : ["comum", "raro", "epico", "lendario"];

  function openChest() {
    onChestStateChange("opening");
    window.setTimeout(() => onChestStateChange("opened"), 760);
  }

  return (
    <article className={styles.previewShell}>
      <header className={styles.previewHeader}>
        <span>{qa.simulationPanel}</span>
        <strong>{language.code} - {STRINGS.adventure.phaseLabel(phase.number)}</strong>
      </header>
      <div className={styles.previewControls}>
        <button className={mode === "complete" ? styles.activePreviewButton : styles.previewButton} onClick={() => onModeChange("complete")} type="button">
          <Trophy size={15} />
          {qa.previewPhaseComplete}
        </button>
        <button className={mode === "chest" ? styles.activePreviewButton : styles.previewButton} onClick={() => onModeChange("chest")} type="button">
          <Gift size={15} />
          {qa.previewChest}
        </button>
        <button className={mode === "item" ? styles.activePreviewButton : styles.previewButton} onClick={() => onModeChange("item")} type="button">
          <PackageOpen size={15} />
          {qa.previewItem}
        </button>
      </div>

      <section className={styles.chestRuleControls}>
        <div>
          <span>{qa.chestTier}</span>
          <div className={styles.rulePills}>
            {tiers.map((tier) => (
              <button
                className={chestTier === tier.tier ? styles.activeRulePill : styles.rulePill}
                key={tier.tier}
                onClick={() => onChestTierChange(tier.tier)}
                type="button"
              >
                {formatRarity(tier.tier)}
              </button>
            ))}
          </div>
        </div>
        <div>
          <span>{qa.itemRarityPreview}</span>
          <div className={styles.rulePills}>
            {visibleRarities.map((rarity) => (
              <button
                className={itemRarity === rarity ? styles.activeRulePill : styles.rulePill}
                key={rarity}
                onClick={() => onItemRarityChange(rarity)}
                type="button"
              >
                {formatRarity(rarity)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className={`${runnerStyles.complete} ${runnerStyles[`complete-${mode === "complete" ? "trophy" : mode}`]} ${styles.previewStage}`}>
        {mode === "complete" ? (
          <>
            <div className={runnerStyles.trophyBadge}><Trophy size={42} /></div>
            <p>{STRINGS.adventure.phaseCompleted}</p>
            <h1>{phase.title}</h1>
            <div className={runnerStyles.completionSummaryGrid}>
              <span>95%</span>
              <span>{phase.is_boss ? STRINGS.adventure.bossLabel : phase.phase_type}</span>
              <span>{phase.sections.length}/6</span>
            </div>
            <div className={runnerStyles.stars}>
              {[1, 2, 3].map((star) => <Star fill="currentColor" key={star} size={30} />)}
            </div>
          </>
        ) : null}

        {mode === "chest" ? (
          <>
            <button
              aria-label={chestState === "opened" ? qa.closeSimulatedChest : qa.openSimulatedChest}
              className={`${runnerStyles.chestReveal} ${styles.qaChestReveal} ${styles[`chestTier-${chestTier}`] ?? ""} ${chestState === "closed" ? styles.chestClosed : styles.chestIsOpening}`}
              onClick={chestState === "opened" ? () => onChestStateChange("closed") : openChest}
              type="button"
            >
              <div className={runnerStyles.chestLid} />
              <div className={runnerStyles.chestBox}><Gift size={34} /></div>
              {chestState !== "closed" ? <div className={styles.chestGlow} /> : null}
              {chestState === "opened" ? (
                <div className={styles.qaChestTreasureWrap}>
                  <span className={styles.qaChestTreasure}>{itemEmoji(itemSlug)}</span>
                  <span className={`${styles.itemRarityBadge} ${styles[`rarity-${itemRarity}`] ?? ""}`}>{formatRarity(itemRarity)}</span>
                </div>
              ) : null}
              <span className={runnerStyles.sparkOne}>*</span>
              <span className={runnerStyles.sparkTwo}>*</span>
              {chestState !== "closed" ? (
                <>
                  <span className={styles.sparkThree}>*</span>
                  <span className={styles.sparkFour}>*</span>
                </>
              ) : null}
            </button>
            {chestState === "closed" ? (
              <span className={styles.chestReadyLabel}>
                {STRINGS.adventure.chestReadyToClaim} · {STRINGS.adventure.chestTitle(String(chestTier))}
                {simulatedChestCount > 1 ? ` · x${simulatedChestCount}` : ""}
              </span>
            ) : null}
          </>
        ) : null}

        {mode === "item" ? (
          <>
            <div className={styles.qaItemRevealWrap}>
              <span className={runnerStyles.itemReveal}>{itemEmoji(itemSlug)}</span>
              <span className={`${styles.itemRarityBadge} ${styles[`rarity-${itemRarity}`] ?? ""}`}>{formatRarity(itemRarity)}</span>
            </div>
            <p>{STRINGS.adventure.earnedItem}</p>
            <h1>{formatSlugTitle(itemSlug)}</h1>
            <small>{phase.title}</small>
          </>
        ) : null}
      </section>

      <ChestRulesPanel openingSlots={chestRules.opening_slots} tiers={tiers} selectedTier={selectedTierRules} />
    </article>
  );
}

function ChestRulesPanel({ openingSlots, selectedTier, tiers }: { openingSlots: number; selectedTier?: AdventureQAChestTier; tiers: AdventureQAChestTier[] }) {
  const qa = STRINGS.adventure.qa;
  return (
    <section className={styles.chestRulesPanel}>
      <header>
        <strong>{qa.chestRules}</strong>
        <span>{qa.openingSlots(openingSlots)}</span>
      </header>
      <div className={styles.chestTierList}>
        {tiers.map((tier) => (
          <article className={styles.chestTierCard} key={tier.tier}>
            <span>{formatRarity(tier.tier)}</span>
            <strong>{qa.unlockMinutes(tier.unlock_minutes)}</strong>
            <div>
              {Object.entries(tier.drop_rates).map(([rarity, rate]) => (
                <em key={rarity}>
                  {formatRarity(rarity)} {rate}%
                </em>
              ))}
            </div>
          </article>
        ))}
      </div>
      {selectedTier ? (
        <p>
          {qa.dropRates}: {Object.entries(selectedTier.drop_rates).map(([rarity, rate]) => `${formatRarity(rarity)} ${rate}%`).join(" - ")}
        </p>
      ) : null}
    </section>
  );
}

function MetricGrid({ catalog }: { catalog: AdventureQACatalog }) {
  const qa = STRINGS.adventure.qa;
  const metrics = [
    { label: qa.phases, value: catalog.summary.phases, icon: Archive },
    { label: qa.sections, value: catalog.summary.sections, icon: Box },
    { label: qa.bosses, value: catalog.summary.bosses, icon: Swords },
    { label: qa.chestSlots, value: catalog.summary.chest_slots, icon: Gem },
    { label: qa.itemMoments, value: catalog.summary.item_moments, icon: Wrench },
    { label: qa.warnings, value: catalog.summary.warnings, icon: AlertTriangle },
  ];
  return (
    <section className={styles.metrics}>
      {metrics.map((metric) => (
        <article className={styles.metric} key={metric.label}>
          <metric.icon size={18} />
          <span>{metric.label}</span>
          <strong>{metric.value}</strong>
        </article>
      ))}
    </section>
  );
}

function LanguageCard({ entry }: { entry: AdventureQALanguage }) {
  const qa = STRINGS.adventure.qa;
  return (
    <article className={styles.languageCard}>
      <div className={styles.languageHeader}>
        <span>{entry.code}</span>
        <strong>{entry.label}</strong>
      </div>
      <dl>
        <Metric label={qa.phases} value={entry.totals.phases} />
        <Metric label={qa.chestPhases} value={entry.totals.chest_phases} />
        <Metric label={qa.words} value={entry.totals.words} />
        <Metric label={qa.characters} value={entry.totals.characters} />
        <Metric label={qa.warnings} value={entry.totals.warnings} />
      </dl>
    </article>
  );
}

function PhaseCard({
  language,
  onRun,
  phase,
  selected,
  spoilerMode,
}: {
  language: AdventureQALanguage;
  onRun: (language: AdventureQALanguage, phase: AdventureQAPhase, mode: SimulationMode) => void;
  phase: AdventureQAPhase;
  selected: boolean;
  spoilerMode: SpoilerMode;
}) {
  const qa = STRINGS.adventure.qa;
  const hasWarnings = phase.warnings.length > 0;
  return (
    <article className={`${styles.phaseCard} ${phase.is_boss ? styles.bossCard : ""} ${selected ? styles.selectedPhaseCard : ""}`}>
      <header className={styles.phaseHeader}>
        <div>
          <span className={styles.phaseMeta}>{language.code} - {qa.phaseSummary(phase.number, phase.sections.length)}</span>
          <h2>{phase.title}</h2>
        </div>
        <div className={styles.phaseBadges}>
          <span>{phase.phase_type}</span>
          {phase.is_boss ? <span className={styles.bossBadge}>{STRINGS.adventure.bossLabel}</span> : null}
          <span className={phase.has_chest ? styles.chestBadge : styles.mutedBadge}>
            {phase.has_chest ? qa.chestSummary(phase.chest_count, phase.chest_tier) : qa.noChest}
          </span>
        </div>
      </header>

      <div className={styles.markerGrid}>
        <Marker label={qa.skillChecks} value={phase.markers.skill_checks} />
        <Marker label={qa.itemMoments} value={phase.markers.item_moments} />
        <Marker label={qa.rewardItems} value={phase.markers.reward_items} />
        <Marker label={qa.words} value={phase.word_ids.length} />
        <Marker label={qa.characters} value={phase.characters.length} />
        <Marker label={qa.warnings} value={phase.warnings.length} />
      </div>

      <div className={styles.simulationActions}>
        <button onClick={() => onRun(language, phase, "complete")} type="button">
          <Trophy size={15} />
          {qa.simulatePhaseComplete}
        </button>
        <button onClick={() => onRun(language, phase, "chest")} type="button">
          <Gift size={15} />
          {qa.simulateChest}
        </button>
        <button onClick={() => onRun(language, phase, "item")} type="button">
          <PackageOpen size={15} />
          {qa.simulateItem}
        </button>
      </div>

      <section className={styles.healthRow}>
        {hasWarnings ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}
        <span>{hasWarnings ? phase.warnings.join(" | ") : qa.noWarnings}</span>
      </section>

      <section className={styles.detailColumns}>
        <div>
          <h3>{qa.technicalPanel}</h3>
          <p>{phase.scenario_slug}</p>
          <p>{qa.questionCount(phase.markers.questions)}</p>
          <p>{qa.wordCount(phase.word_ids.length)}</p>
          <p>{qa.characterCount(phase.characters.length)}</p>
          {phase.boss_reward_slugs.length > 0 ? <p>{qa.bossReward}: {phase.boss_reward_slugs.join(", ")}</p> : null}
        </div>

        <div>
          <h3>{qa.sectionDetails}</h3>
          <div className={styles.sectionList}>
            {phase.sections.map((section) => (
              <details key={section.section_number}>
                <summary>
                  <span>{section.section_number}</span>
                  <strong>{section.section_type}</strong>
                  <em>{qa.stepCount(section.step_count)}</em>
                </summary>
                <div className={styles.sectionDetails}>
                  <p>{qa.questionCount(section.markers.questions)}</p>
                  <p>{qa.wordCount(section.word_ids.length)}</p>
                  <p>{qa.characterCount(section.characters.length)}</p>
                  {spoilerMode !== "hidden" && section.item_tags.length > 0 ? <p>{section.item_tags.join(", ")}</p> : null}
                  {spoilerMode === "full" && section.reward_item_slugs.length > 0 ? <p>{section.reward_item_slugs.join(", ")}</p> : null}
                  {spoilerMode === "full" && section.word_ids.length > 0 ? <p>{section.word_ids.slice(0, 12).join(", ")}</p> : null}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </>
  );
}

function Marker({ label, value }: { label: string; value: number }) {
  return (
    <span className={value > 0 ? styles.marker : styles.emptyMarker}>
      <strong>{value}</strong>
      {label}
    </span>
  );
}

function State({ message }: { message: string }) {
  return <p className={styles.state}>{message}</p>;
}

function matchesFilter(phase: AdventureQAPhase, filter: PhaseFilter) {
  if (filter === "chests") return phase.has_chest;
  if (filter === "bosses") return phase.is_boss;
  if (filter === "itemMoments") return phase.markers.item_moments > 0;
  if (filter === "skillChecks") return phase.markers.skill_checks > 0;
  if (filter === "warnings") return phase.warnings.length > 0;
  return true;
}

function filterLabel(filter: PhaseFilter) {
  const qa = STRINGS.adventure.qa;
  if (filter === "chests") return qa.filterChests;
  if (filter === "bosses") return qa.filterBosses;
  if (filter === "itemMoments") return qa.filterItemMoments;
  if (filter === "skillChecks") return qa.filterSkillChecks;
  if (filter === "warnings") return qa.filterWarnings;
  return qa.filterAll;
}

function spoilerLabel(mode: SpoilerMode) {
  const qa = STRINGS.adventure.qa;
  if (mode === "hidden") return qa.spoilerHidden;
  if (mode === "full") return qa.spoilerFull;
  return qa.spoilerTechnical;
}

function phaseKey(language: AdventureQALanguage, phase: AdventureQAPhase) {
  return `${language.code}-${phase.number}`;
}

function firstRewardSlug(phase: AdventureQAPhase) {
  for (const section of phase.sections) {
    if (section.reward_item_slugs[0]) return section.reward_item_slugs[0];
  }
  return "";
}

function formatSlugTitle(slug: string) {
  return slug
    .split("_")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function itemEmoji(slug: string) {
  if (slug.includes("agua") || slug.includes("wasser") || slug.includes("acqua")) return "💧";
  if (slug.includes("pan") || slug.includes("brot") || slug.includes("pane")) return "🥖";
  if (slug.includes("manzana") || slug.includes("apfel") || slug.includes("mela")) return "🍎";
  if (slug.includes("sello") || slug.includes("siegel") || slug.includes("sigillo")) return "🛡️";
  return "🎁";
}

function formatRarity(rarity: PreviewRarity) {
  const labels = STRINGS.adventure.itemRarity as Record<string, string>;
  return labels[String(rarity)] ?? String(rarity);
}

function fallbackChestTiers(): AdventureQAChestTier[] {
  return [
    { tier: "comum", rank: 1, unlock_minutes: 2, drop_rates: { comum: 75, raro: 22, epico: 3, lendario: 0 } },
    { tier: "raro", rank: 2, unlock_minutes: 10, drop_rates: { comum: 40, raro: 42, epico: 16, lendario: 2 } },
    { tier: "epico", rank: 3, unlock_minutes: 30, drop_rates: { comum: 15, raro: 38, epico: 35, lendario: 12 } },
    { tier: "lendario", rank: 4, unlock_minutes: 120, drop_rates: { comum: 5, raro: 25, epico: 40, lendario: 30 } },
  ];
}

function chestTitle(state: ChestPreviewState) {
  const qa = STRINGS.adventure.qa;
  if (state === "opened") return qa.chestOpened;
  if (state === "opening") return qa.chestOpening;
  return qa.chestClosed;
}
