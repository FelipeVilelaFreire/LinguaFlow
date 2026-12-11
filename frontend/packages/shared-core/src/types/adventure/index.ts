import type { WordTier } from "../sections";

export interface AvailableLanguage {
  code: string;
  chapter_title: string;
  chapter_subtitle: string;
}

export type PhaseType = "story" | "review" | "boss";

export interface AdventureProgress {
  current_phase: number;
  reward_unlocked: boolean;
  started_at: string;
  completed_at: string | null;
}

export interface ApiAdventurePhase {
  id: number;
  number: number;
  title: string;
  narrative_intro: string;
  narrative_outro: string;
  key_words: string[];
  scenario_slug: string;
  phrase_count: number;
  phase_type: PhaseType;
  npc_name?: string;
  is_boss: boolean;
  is_completed: boolean;
  score: number | null;
  completed_sections: number;
  section_count?: number;
}

export interface ApiAdventureChapter {
  id: number;
  slug: string;
  language_code: string;
  level: string;
  order: number;
  title: string;
  subtitle: string;
  background: string;
  boss_name: string;
  boss_intro: string;
  reward_name: string;
  reward_description: string;
  phases: ApiAdventurePhase[];
  progress: AdventureProgress | null;
}

export interface AdventurePhase extends ApiAdventurePhase {
  section_count: number;
  completed_sections: number;
  phase_type: PhaseType;
  npc_name: string;
  vocab_gate?: string[];
}

export interface AdventureChapter extends Omit<ApiAdventureChapter, "phases"> {
  phases: AdventurePhase[];
}

export interface ApiAdventureCharacter {
  id: number;
  slug: string;
  name: string;
  role: string;
  emoji: string;
  character_type: "main" | "ally" | "boss" | "npc";
  description: string;
  quote: string;
  lang_bridge: boolean;
  order: number;
  is_met: boolean;
}

export type ItemRarity = "comum" | "raro" | "epico" | "lendario" | "mitico";
export type ItemAction = "examinar" | "entregar" | "usar" | "equipar";
export type ItemTag = "comida" | "bebida" | "arma" | "documento" | "moneda" | "remedio" | "comum" | "";

export interface ApiAdventureSkill {
  id: number;
  slug: string;
  name: string;
  description: string;
  category: "combate" | "sobrevivencia" | "social" | "investigacao" | "suporte";
  emoji: string;
  base_power: number;
  order: number;
}

export interface ApiAdventureItem {
  id: number;
  slug: string;
  emoji: string;
  name: string;
  lore: string;
  rarity: ItemRarity;
  action: ItemAction;
  order: number;
  source_phase_number: number | null;
  source_character_name: string | null;
  word_id?: string;
  item_tag?: ItemTag;
  hp_effect?: number;
  skill?: ApiAdventureSkill | null;
  is_degraded?: boolean;
}

export interface ApiUserInventoryItem {
  id: number;
  item: ApiAdventureItem;
  quantity: number;
  used_count: number;
  earned_at: string;
  is_used: boolean;
  used_at: string | null;
}

export interface ApiUserChest {
  id: number;
  phase_number: number;
  chapter_slug: string;
  reward_slot: number;
  chest_tier: ItemRarity;
  phase_score: number;
  status: "stored" | "opening" | "ready" | "claimed" | "discarded";
  rolled_rarity: ItemRarity | "";
  earned_item: ApiAdventureItem | null;
  created_at: string;
  started_at: string | null;
  unlock_at: string | null;
  claimed_at: string | null;
  is_ready: boolean;
}

export interface ApiUserSkillMastery {
  id: number;
  skill: ApiAdventureSkill;
  xp: number;
  level: number;
  uses_count: number;
  last_used_at: string | null;
}

export interface StreakData {
  current: number;
  longest: number;
  updated_today: boolean;
}

export interface EarnedItemData {
  slug?: string;
  emoji: string;
  name: string;
  lore: string;
  rarity: ItemRarity;
  action: ItemAction;
  source_character_name?: string | null;
  source_phase_number?: number | null;
}

export type HeroRankKey = "bronze" | "prata" | "ouro" | "platina" | "diamante" | "mestre" | "lendario";
export type MissionGradeKey = "F" | "E" | "D" | "C" | "B" | "A" | "S" | "S+";

export interface HeroRank {
  key: HeroRankKey;
  division: string;
  score: number;
  current_floor: number;
  next_floor: number | null;
  progress_current: number;
  progress_next: number | null;
  progress_pct: number;
  next_key: HeroRankKey | null;
}

export interface HeroStats {
  phases_completed: number;
  xp: number;
  level: number;
  xp_current_level: number;
  xp_next_level: number | null;
  hp_current: number;
  hp_max: number;
  rank: HeroRank;
  is_exhausted: boolean;
  next_passive_recovery_at: string | null;
  passive_recovery_amount: number;
  passive_recovery_hours: number;
  passive_recovered?: number;
  current_streak: number;
  longest_streak: number;
  total_words: number;
  words_by_tier: Record<"bronze" | "prata" | "ouro" | "diamante" | "esmeralda", number>;
  attributes: {
    vocabulario: number;
    gramatica: number;
    fluencia: number;
  };
  skills?: ApiUserSkillMastery[];
  achievements: Array<{
    key: string;
    emoji: string;
    label: string;
    desc: string;
  }>;
}

export interface HeroReward {
  xp_awarded: number;
  hp_delta: number;
  level: number;
  level_up: boolean;
  xp_total: number;
  xp_current_level: number;
  xp_next_level: number | null;
  hp_current: number;
  hp_max: number;
  rank?: HeroRank;
  is_exhausted: boolean;
  next_passive_recovery_at: string | null;
  passive_recovery_amount: number;
  passive_recovery_hours: number;
}

export interface AdventureSectionResult {
  score: number;
  grade: MissionGradeKey;
  mistakes: number;
  question_count: number;
  max_consecutive_mistakes: number;
  retry_required?: boolean;
  minimum_score?: number;
}

export interface ApiWordMastery {
  word_id: string;
  tier: WordTier;
  streak: number;
  last_seen_at: string | null;
}

export interface AdventureQASectionMarkers {
  item_moments: number;
  skill_checks: number;
  reward_items: number;
  flagged_steps: number;
  questions: number;
  vocab_lists: number;
}

export interface AdventureQASection {
  section_number: number;
  section_type: string;
  markers: AdventureQASectionMarkers;
  word_ids: string[];
  characters: string[];
  reward_item_slugs: string[];
  item_tags: string[];
  skills: string[];
  step_kinds: Record<string, number>;
  step_count: number;
  has_recap: boolean;
}

export interface AdventureQAPhase {
  number: number;
  title: string;
  phase_type: PhaseType | string;
  is_boss: boolean;
  scenario_slug: string;
  phrase_count: number;
  key_words: string[];
  has_chest: boolean;
  chest_tier: ItemRarity | "";
  chest_count: number;
  boss_reward_slugs: string[];
  markers: AdventureQASectionMarkers;
  word_ids: string[];
  characters: string[];
  sections: AdventureQASection[];
  warnings: string[];
}

export interface AdventureQALanguageTotals {
  phases: number;
  sections: number;
  bosses: number;
  chest_phases: number;
  chest_slots: number;
  item_moments: number;
  skill_checks: number;
  reward_items: number;
  words: number;
  characters: number;
  warnings: number;
}

export interface AdventureQALanguage {
  code: string;
  label: string;
  module: string;
  totals: AdventureQALanguageTotals;
  phases: AdventureQAPhase[];
}

export interface AdventureQACatalog {
  languages: AdventureQALanguage[];
  summary: {
    languages: number;
    phases: number;
    sections: number;
    bosses: number;
    chest_phases: number;
    chest_slots: number;
    item_moments: number;
    skill_checks: number;
    reward_items: number;
    warnings: number;
  };
  chest_rules: {
    opening_slots: number;
    tiers: AdventureQAChestTier[];
  };
}

export interface AdventureQAChestTier {
  tier: ItemRarity | string;
  rank: number;
  unlock_minutes: number;
  drop_rates: Record<ItemRarity | string, number>;
}
