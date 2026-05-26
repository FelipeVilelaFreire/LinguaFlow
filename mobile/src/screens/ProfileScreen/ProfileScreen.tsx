import { AntDesign, Feather } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import type { ComponentProps } from "react";
import { useEffect, useState } from "react";
import { Image, Modal, Pressable, ScrollView, Text, View } from "react-native";
import { COLORS, STRINGS, adventureService, authService, contentService, getFlagImage, getHeroRankTheme, getStudyAreaTheme, notifyActiveGoalChanged } from "@linguaflow/shared-core";
import type { Goal, HeroStats, HistoryMonth, User } from "@linguaflow/shared-core";
import {
  ProfileAddAreaModal,
  ProfileConfirmModal,
  ProfileEditRoutineModal,
} from "@/src/components/modals";
import { styles } from "./ProfileScreen.styles";

const LOGO = require("../../../assets/lang-plus.svg");

export function ProfileScreen() {
  const [user, setUser] = useState<User | null>(null);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [history, setHistory] = useState<HistoryMonth | null>(null);
  const [hero, setHero] = useState<HeroStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<"add" | "routine" | "delete" | null>(null);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [showAccount, setShowAccount] = useState(false);
  const [uiLocale, setUiLocale] = useState<"pt" | "en">("pt");
  const [switchingGoal, setSwitchingGoal] = useState<Goal | null>(null);

  useEffect(() => {
    const today = new Date();
    Promise.all([
      authService.me(),
      contentService.listGoals(),
      contentService.getHistory(today.getFullYear(), today.getMonth() + 1).catch(() => null),
      adventureService.getHeroStats().catch(() => null),
    ])
      .then(([nextUser, nextGoals, nextHistory, nextHero]) => {
        setUser(nextUser);
        setGoals(nextGoals);
        setHistory(nextHistory);
        setHero(nextHero);
      })
      .finally(() => setLoading(false));
  }, []);

  async function logout() {
    await authService.logout();
    router.replace("/login");
  }

  function upsertGoal(goal: Goal) {
    if (goal.is_active) notifyActiveGoalChanged(goal);
    setGoals((current) => {
      const normalized = goal.is_active ? current.map((item) => ({ ...item, is_active: item.id === goal.id })) : current;
      return normalized.some((item) => item.id === goal.id)
        ? normalized.map((item) => item.id === goal.id ? goal : item)
        : [...normalized, goal];
    });
  }

  async function activateGoal(goal: Goal) {
    setSwitchingGoal(goal);
    try {
      const [updated] = await Promise.all([
        contentService.activateGoal(goal.id),
        new Promise((resolve) => setTimeout(resolve, 920)),
      ]);
      upsertGoal(updated);
    } finally {
      setTimeout(() => setSwitchingGoal(null), 260);
    }
  }

  async function deleteGoal(goal: Goal) {
    const result = await contentService.deleteGoal(goal.id);
    setGoals((current) => current.filter((item) => item.id !== goal.id).map((item) => ({
      ...item,
      is_active: result.current_goal?.id === item.id ? true : item.is_active,
    })));
    if (result.current_goal) upsertGoal(result.current_goal);
    else notifyActiveGoalChanged(null);
    setModal(null);
    setSelectedGoal(null);
  }

  if (loading) return <State message={STRINGS.profile.loading} />;
  if (!user) return <State message={STRINGS.profile.unavailable} />;

  const activeGoal = goals.find((goal) => goal.is_active);
  const inactiveGoals = goals.filter((goal) => !goal.is_active);
  const theme = getStudyAreaTheme(activeGoal);

  if (showAccount) {
    return (
      <AccountSettings
        pageColor={theme.page}
        primaryColor={theme.primary}
        textOnPrimary={theme.textOnPrimary}
        user={user}
        uiLocale={uiLocale}
        onBack={() => setShowAccount(false)}
        onLocaleChange={setUiLocale}
        onLogout={logout}
      />
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: theme.page }]}>
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Pressable style={styles.userCard} onPress={() => setShowAccount(true)}>
        <Text style={[styles.avatar, { backgroundColor: theme.primary, color: theme.textOnPrimary }]}>{user.username.charAt(0).toUpperCase()}</Text>
        <View style={styles.userText}>
          <Text style={styles.username}>{user.username}</Text>
          <Text style={styles.email}>{user.email || STRINGS.profile.noEmail}</Text>
          <Text style={styles.member}>{STRINGS.profile.memberLabel}</Text>
        </View>
        <AntDesign name="right" size={16} color={COLORS.gray300} />
      </Pressable>

      {activeGoal ? (
        <ActiveGoalCard goal={activeGoal} onEdit={() => { setSelectedGoal(activeGoal); setModal("routine"); }} />
      ) : null}

      {hero ? <HeroProfileCard hero={hero} user={user} /> : null}

      <WeekPreview activeGoal={activeGoal ?? null} history={history} />

      {inactiveGoals.length > 0 ? (
        <View style={styles.listCard}>
          <Text style={styles.sectionLabel}>{STRINGS.profile.otherAreas}</Text>
          {inactiveGoals.map((goal) => (
            <View style={styles.areaRow} key={goal.id}>
              <LangFlag code={goal.target_language?.code ?? ""} />
              <View style={styles.areaText}>
                <Text style={styles.areaTitle}>{languageName(goal)}</Text>
                <Text style={styles.areaDetail}>{goal.source_language?.code} {"->"} {goal.target_language?.code} - {goal.target_level}</Text>
              </View>
              <Pressable
                style={[styles.useButton, { backgroundColor: getStudyAreaTheme(goal).primary }, switchingGoal ? styles.disabledButton : null]}
                disabled={Boolean(switchingGoal)}
                onPress={() => activateGoal(goal)}
              >
                <Text style={styles.useButtonText}>{STRINGS.profile.useArea}</Text>
              </Pressable>
              <Pressable style={styles.trashButton} onPress={() => { setSelectedGoal(goal); setModal("delete"); }}>
                <Feather name="trash-2" size={14} color={COLORS.errorStrong} />
              </Pressable>
            </View>
          ))}
        </View>
      ) : null}

      <Pressable style={styles.addArea} onPress={() => setModal("add")}>
        <View style={[styles.addIcon, { backgroundColor: theme.primarySoft }]}><Feather name="plus" size={18} color={theme.primary} /></View>
        <View style={styles.userText}>
          <Text style={styles.addAreaTitle}>{STRINGS.profile.addArea}</Text>
          <Text style={styles.addAreaDetail}>{STRINGS.profile.addAreaDetail}</Text>
        </View>
        <AntDesign name="right" size={16} color={COLORS.gray300} />
      </Pressable>

      <View style={styles.planCard}>
        <Text style={styles.sectionLabel}>{STRINGS.profile.planLabel}</Text>
        <View style={styles.planRow}>
          <View>
            <Text style={styles.planName}>{STRINGS.profile.planName}</Text>
            <Text style={styles.planDetail}>{STRINGS.profile.planDetail}</Text>
          </View>
          <Pressable style={styles.upgradeButton}><Text style={styles.upgradeText}>{STRINGS.profile.upgrade}</Text></Pressable>
        </View>
      </View>

      <Pressable style={styles.signOut} onPress={logout}><Text style={styles.signOutText}>{STRINGS.profile.signOut}</Text></Pressable>

      {modal === "add" ? (
        <ProfileAddAreaModal
          sourceLanguageCode={activeGoal?.source_language?.code ?? "PT"}
          onClose={() => setModal(null)}
          onCreated={upsertGoal}
        />
      ) : null}
      {modal === "routine" && selectedGoal ? <ProfileEditRoutineModal goal={selectedGoal} onClose={() => setModal(null)} onSaved={upsertGoal} /> : null}
      {modal === "delete" && selectedGoal ? (
        <ProfileConfirmModal
          title={STRINGS.profile.deleteAreaTitle}
          detail={STRINGS.profile.deleteAreaBody(languageName(selectedGoal))}
          onCancel={() => setModal(null)}
          onConfirm={() => deleteGoal(selectedGoal)}
        />
      ) : null}
    </ScrollView>
    {switchingGoal ? <AreaSwitchTransition goal={switchingGoal} /> : null}
    </View>
  );
}

function AreaSwitchTransition({ goal }: { goal: Goal }) {
  const theme = getStudyAreaTheme(goal);
  const targetCode = goal.target_language?.code ?? theme.code;

  return (
    <Modal animationType="fade" transparent visible>
      <View style={[styles.switchOverlay, { backgroundColor: theme.primary }]}>
        <View style={styles.switchPanel}>
          <Text style={styles.switchBadge}>{STRINGS.profile.switchingArea}</Text>
          <View style={styles.switchLogoWrap}>
            <Image source={LOGO} style={styles.switchLogo} resizeMode="contain" accessibilityLabel={STRINGS.app.name} />
            <View style={styles.switchFlagWrap}><LangFlag code={targetCode} large /></View>
          </View>
          <Text style={styles.switchTitle}>{STRINGS.profile.switchAreaTitle(languageName(goal))}</Text>
          <Text style={styles.switchDetail}>{STRINGS.profile.switchAreaDetail}</Text>
          <View style={styles.switchBar}>
            <View style={styles.switchBarFill} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

function AccountSettings({
  pageColor,
  primaryColor,
  textOnPrimary,
  user,
  uiLocale,
  onBack,
  onLocaleChange,
  onLogout,
}: {
  pageColor: string;
  primaryColor: string;
  textOnPrimary: string;
  user: User;
  uiLocale: "pt" | "en";
  onBack: () => void;
  onLocaleChange: (locale: "pt" | "en") => void;
  onLogout: () => void;
}) {
  return (
    <View style={[styles.accountPage, { backgroundColor: pageColor }]}>
      <View style={styles.accountTopbar}>
        <Pressable style={styles.accountBack} onPress={onBack}>
          <Feather name="arrow-left" size={18} color={COLORS.gray600} />
        </Pressable>
        <Text style={styles.accountTitle}>{STRINGS.profile.accountSection}</Text>
        <View style={styles.accountTopbarSpacer} />
      </View>
      <ScrollView contentContainerStyle={styles.accountContent}>
        <View style={styles.accountUserCard}>
          <Text style={[styles.avatar, { backgroundColor: primaryColor, color: textOnPrimary }]}>{user.username.charAt(0).toUpperCase()}</Text>
          <View style={styles.userText}>
            <Text style={styles.username}>{user.username}</Text>
            <Text style={styles.email}>{user.email || STRINGS.profile.noEmail}</Text>
          </View>
        </View>

        <View style={styles.accountPanel}>
          <Text style={styles.sectionLabel}>{STRINGS.profile.interfaceLanguage}</Text>
          <View style={styles.localeTabs}>
            {(["pt", "en"] as const).map((locale) => (
              <Pressable style={uiLocale === locale ? styles.activeLocale : styles.localeTab} key={locale} onPress={() => onLocaleChange(locale)}>
                <Text style={uiLocale === locale ? styles.activeLocaleText : styles.localeTabText}>
                  {locale === "pt" ? STRINGS.profile.portuguese : STRINGS.profile.english}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.settingsList}>
          <SettingsRow icon="mail" text={user.email || STRINGS.profile.noEmail} />
          <SettingsRow icon="key" text={STRINGS.profile.changePassword} chevron />
          <SettingsRow icon="globe" text={`${STRINGS.profile.interfaceLanguage}: ${uiLocale === "pt" ? STRINGS.profile.portuguese : STRINGS.profile.english}`} />
        </View>

        <Pressable style={styles.accountLogout} onPress={onLogout}>
          <Feather name="log-out" size={16} color={COLORS.errorStrong} />
          <Text style={styles.signOutText}>{STRINGS.profile.signOut}</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

function SettingsRow({ icon, text, chevron }: { icon: ComponentProps<typeof Feather>["name"]; text: string; chevron?: boolean }) {
  return (
    <View style={styles.settingsRow}>
      <Feather name={icon} size={16} color={COLORS.gray400} />
      <Text style={styles.settingsText}>{text}</Text>
      {chevron ? <Text style={styles.settingsChevron}>{">"}</Text> : null}
    </View>
  );
}

function ActiveGoalCard({ goal, onEdit }: { goal: Goal; onEdit: () => void }) {
  const theme = getStudyAreaTheme(goal);

  return (
    <View style={styles.courseCard}>
      <View style={styles.courseHeader}>
        <LangFlag code={goal.target_language?.code ?? ""} large />
        <View style={styles.courseText}>
          <Text style={styles.cardTitle}>{languageName(goal)}</Text>
          <View style={styles.badgeRow}>
            <Text style={[styles.langBadge, { backgroundColor: theme.primarySoft, color: theme.primary }]}>{goal.source_language?.code} {"->"} {goal.target_language?.code}</Text>
            <Text style={styles.levelBadge}>{goal.target_level}</Text>
          </View>
        </View>
      </View>
      <View style={styles.divider} />
      <View style={styles.routineRow}>
        <Feather name="clock" size={14} color={COLORS.gray400} />
        <Text style={styles.routineText}>{formatDays(goal.study_weekdays)} - {formatMinutes(goal.session_minutes)}</Text>
        <Pressable onPress={onEdit}><Text style={[styles.linkText, { color: theme.primary }]}>{STRINGS.profile.editRoutine}</Text></Pressable>
      </View>
    </View>
  );
}

function HeroProfileCard({ hero, user }: { hero: HeroStats; user: User }) {
  const xpCurrent = Math.max(0, hero.xp - hero.xp_current_level);
  const xpTotal = hero.xp_next_level ? Math.max(1, hero.xp_next_level - hero.xp_current_level) : Math.max(1, hero.xp);
  const xpPct = clampPercent((xpCurrent / xpTotal) * 100);
  const hpPct = clampPercent((hero.hp_current / Math.max(1, hero.hp_max)) * 100);
  const rankName = STRINGS.adventure.heroRankNames[hero.rank.key];
  const rankLabel = STRINGS.adventure.heroRankDisplay(rankName, hero.rank.division);
  const nextRankName = hero.rank.next_key ? STRINGS.adventure.heroRankNames[hero.rank.next_key] : null;
  const rankTotal = hero.rank.progress_next ?? STRINGS.adventure.completedLabel;
  const rankTheme = getHeroRankTheme(hero.rank.key);

  return (
    <View style={styles.heroCard}>
      <View style={styles.heroHeader}>
        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeInitial}>{user.username.charAt(0).toUpperCase()}</Text>
          <Text style={styles.heroBadgeLevel}>{hero.level}</Text>
        </View>
        <View>
          <Text style={styles.heroTitle}>{STRINGS.adventure.hero}</Text>
          <Text style={styles.heroLevel}>{STRINGS.adventure.heroSkillLevel(hero.level)}</Text>
        </View>
      </View>
      <View style={styles.heroStatGrid}>
        <HeroProgressCard
          label={STRINGS.adventure.heroHp}
          value={STRINGS.adventure.heroXpProgress(hero.hp_current, hero.hp_max)}
          percent={hpPct}
          hp
        />
        <HeroProgressCard
          label={STRINGS.adventure.heroXp}
          value={STRINGS.adventure.heroXpProgress(xpCurrent, xpTotal)}
          percent={xpPct}
        />
      </View>
      <View style={[styles.heroRankCard, { backgroundColor: rankTheme.bg, borderColor: rankTheme.border }]}>
        <View style={styles.heroRankHeader}>
          <View style={styles.userText}>
            <Text style={[styles.heroRankLabel, { color: rankTheme.text }]}>{STRINGS.adventure.heroRank}</Text>
            <Text style={[styles.heroRankValue, { color: rankTheme.text }]}>{rankLabel}</Text>
            {nextRankName ? <Text style={styles.heroRankHint}>{STRINGS.adventure.heroNextRank(nextRankName)}</Text> : null}
          </View>
          <Text style={styles.heroRankProgress}>{STRINGS.adventure.heroRankProgress(hero.rank.progress_current, rankTotal)}</Text>
        </View>
        <View style={styles.heroProgressTrack}>
          <View style={[styles.heroRankFill, { backgroundColor: rankTheme.accent, width: `${hero.rank.progress_pct}%` }]} />
        </View>
      </View>
    </View>
  );
}

function HeroProgressCard({ label, value, percent, hp = false }: { label: string; value: string; percent: number; hp?: boolean }) {
  return (
    <View style={styles.heroStatCard}>
      <View style={styles.heroStatRow}>
        <Text style={styles.heroStatLabel}>{label}</Text>
        <Text style={styles.heroStatValue}>{value}</Text>
      </View>
      <View style={styles.heroProgressTrack}>
        <View style={[hp ? styles.heroHpFill : styles.heroXpFill, { width: `${percent}%` }]} />
      </View>
    </View>
  );
}

function WeekPreview({ activeGoal, history }: { activeGoal: Goal | null; history: HistoryMonth | null }) {
  const theme = getStudyAreaTheme(activeGoal);
  const today = new Date();
  const completedDates = new Set<string>();
  history?.goals.forEach((goal) => goal.days.forEach((day) => {
    if (day.completed) completedDates.add(day.date);
  }));
  const routineSet = new Set(activeGoal?.study_weekdays ?? []);
  const last7 = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - 6 + index);
    return date.toISOString().split("T")[0];
  });

  return (
    <View style={styles.weekCard}>
      <View style={styles.weekHeader}>
        <Text style={styles.sectionLabel}>{STRINGS.profile.weekActivity}</Text>
        <Link href="/history" style={[styles.linkText, { color: theme.primary }]}>{STRINGS.profile.viewHistory}</Link>
      </View>
      <View style={styles.weekGrid}>
        {last7.map((dateString) => {
          const date = new Date(`${dateString}T12:00:00`);
          const weekdayIndex = date.getDay() === 0 ? 6 : date.getDay() - 1;
          const completed = completedDates.has(dateString);
          const planned = routineSet.has(weekdayIndex);
          return (
            <View style={styles.weekDay} key={dateString}>
              <Text
                style={[
                  styles.weekDate,
                  planned ? [styles.plannedDay, { backgroundColor: theme.primarySoft }] : null,
                  completed ? [styles.completedDay, { backgroundColor: theme.primary, color: theme.textOnPrimary }] : null,
                ]}
              >
                {date.getDate()}
              </Text>
              <Text style={styles.weekLabel}>{STRINGS.weekdays.short[weekdayIndex]}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}


function LangFlag({ code, large = false }: { code: string; large?: boolean }) {
  const flag = getFlagImage(code, large ? "xl" : "sm");
  return <Image source={{ uri: flag.src }} style={large ? styles.flagLarge : styles.flag} />;
}

function State({ message }: { message: string }) {
  return <View style={styles.state}><Text style={styles.stateText}>{message}</Text></View>;
}


function languageName(goal: Goal) {
  const code = goal.target_language?.code ?? "";
  return STRINGS.languages[code as keyof typeof STRINGS.languages] ?? goal.target_language?.name ?? code;
}

function formatDays(days: number[]) {
  if (days.length === 0) return STRINGS.profile.casualStudy;
  if (days.length === 7) return STRINGS.profile.allDays;
  return days.map((day) => STRINGS.weekdays.short[day]).join(", ");
}

function formatMinutes(minutes: number) {
  if (minutes === 60) return STRINGS.onboarding.hourShort;
  if (minutes === 90) return STRINGS.onboarding.hourAndHalfShort;
  return STRINGS.onboarding.minutesShort(minutes);
}

function clampPercent(value: number) {
  return Math.min(100, Math.max(0, Math.round(value)));
}
