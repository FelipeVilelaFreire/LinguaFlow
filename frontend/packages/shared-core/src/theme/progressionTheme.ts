import type { HeroRankKey, MissionGradeKey } from "../types/adventure";

export interface ProgressionVisualTokens {
  bg: string;
  border: string;
  text: string;
  accent: string;
  soft: string;
  glow: string;
}

export const HERO_RANK_THEME: Record<HeroRankKey, ProgressionVisualTokens> = {
  bronze: {
    bg: "#fff7ed",
    border: "#fed7aa",
    text: "#9a3412",
    accent: "#c2410c",
    soft: "rgba(194,65,12,0.14)",
    glow: "rgba(194,65,12,0.22)",
  },
  prata: {
    bg: "#f8fafc",
    border: "#cbd5e1",
    text: "#475569",
    accent: "#64748b",
    soft: "rgba(100,116,139,0.14)",
    glow: "rgba(100,116,139,0.22)",
  },
  ouro: {
    bg: "#fffbeb",
    border: "#fde68a",
    text: "#92400e",
    accent: "#d97706",
    soft: "rgba(217,119,6,0.15)",
    glow: "rgba(217,119,6,0.24)",
  },
  platina: {
    bg: "#ecfeff",
    border: "#a5f3fc",
    text: "#0e7490",
    accent: "#0891b2",
    soft: "rgba(8,145,178,0.14)",
    glow: "rgba(8,145,178,0.24)",
  },
  diamante: {
    bg: "#eff6ff",
    border: "#bfdbfe",
    text: "#1d4ed8",
    accent: "#2563eb",
    soft: "rgba(37,99,235,0.14)",
    glow: "rgba(37,99,235,0.24)",
  },
  mestre: {
    bg: "#f5f3ff",
    border: "#ddd6fe",
    text: "#6d28d9",
    accent: "#7c3aed",
    soft: "rgba(124,58,237,0.14)",
    glow: "rgba(124,58,237,0.24)",
  },
  lendario: {
    bg: "#fff1f2",
    border: "#fecdd3",
    text: "#be123c",
    accent: "#e11d48",
    soft: "rgba(225,29,72,0.14)",
    glow: "rgba(225,29,72,0.26)",
  },
};

export const MISSION_GRADE_THEME: Record<MissionGradeKey, ProgressionVisualTokens> = {
  F: { bg: "#f4f4f5", border: "#d4d4d8", text: "#52525b", accent: "#71717a", soft: "rgba(113,113,122,0.12)", glow: "rgba(113,113,122,0.18)" },
  E: { bg: "#fef2f2", border: "#fecaca", text: "#b91c1c", accent: "#dc2626", soft: "rgba(220,38,38,0.12)", glow: "rgba(220,38,38,0.18)" },
  D: { bg: "#fff7ed", border: "#fed7aa", text: "#c2410c", accent: "#ea580c", soft: "rgba(234,88,12,0.12)", glow: "rgba(234,88,12,0.18)" },
  C: { bg: "#fffbeb", border: "#fde68a", text: "#a16207", accent: "#ca8a04", soft: "rgba(202,138,4,0.12)", glow: "rgba(202,138,4,0.18)" },
  B: { bg: "#f0fdf4", border: "#bbf7d0", text: "#15803d", accent: "#16a34a", soft: "rgba(22,163,74,0.12)", glow: "rgba(22,163,74,0.18)" },
  A: { bg: "#ecfeff", border: "#a5f3fc", text: "#0e7490", accent: "#0891b2", soft: "rgba(8,145,178,0.12)", glow: "rgba(8,145,178,0.2)" },
  S: { bg: "#eff6ff", border: "#bfdbfe", text: "#1d4ed8", accent: "#2563eb", soft: "rgba(37,99,235,0.13)", glow: "rgba(37,99,235,0.22)" },
  "S+": { bg: "#f5f3ff", border: "#ddd6fe", text: "#6d28d9", accent: "#7c3aed", soft: "rgba(124,58,237,0.14)", glow: "rgba(124,58,237,0.26)" },
};

export function getHeroRankTheme(rank: HeroRankKey): ProgressionVisualTokens {
  return HERO_RANK_THEME[rank] ?? HERO_RANK_THEME.bronze;
}

export function getMissionGradeTheme(grade: MissionGradeKey): ProgressionVisualTokens {
  return MISSION_GRADE_THEME[grade] ?? MISSION_GRADE_THEME.F;
}
