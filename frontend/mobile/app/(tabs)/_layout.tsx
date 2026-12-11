import { Feather } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Animated, Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import {
  COLORS,
  FONT_SIZE,
  RADIUS,
  SPACING,
  STRINGS,
  contentService,
  getFlagImage,
  getStudyAreaTheme,
  notifyActiveGoalChanged,
  useActiveGoal,
} from "@linguaflow/shared-core";
import type { Goal } from "@linguaflow/shared-core";

const LOGO = require("../../assets/lang-plus.svg");

export default function TabsLayout() {
  const { goal } = useActiveGoal();
  const theme = getStudyAreaTheme(goal);

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        header: () => <AreaSwitcherHeader />,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: COLORS.gray400,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopColor: theme.primarySoft,
        },
      }}
    >
      <Tabs.Screen name="home" options={{ title: STRINGS.nav.home }} />
      <Tabs.Screen name="adventure" options={{ title: STRINGS.nav.adventure }} />
      <Tabs.Screen name="study" options={{ title: STRINGS.nav.study }} />
      <Tabs.Screen name="vocabulary" options={{ title: STRINGS.nav.vocabulary }} />
      <Tabs.Screen name="profile" options={{ title: STRINGS.nav.profile }} />
    </Tabs>
  );
}

function AreaSwitcherHeader() {
  const { goal } = useActiveGoal();
  const theme = getStudyAreaTheme(goal);
  const [open, setOpen] = useState(false);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(false);
  const [switchingGoal, setSwitchingGoal] = useState<Goal | null>(null);

  async function openSwitcher() {
    setOpen(true);
    setLoading(true);
    try {
      setGoals(await contentService.listGoals());
    } finally {
      setLoading(false);
    }
  }

  async function activateGoal(nextGoal: Goal) {
    if (nextGoal.id === goal?.id) {
      setOpen(false);
      return;
    }
    setSwitchingGoal(nextGoal);
    try {
      const [updatedGoal] = await Promise.all([
        contentService.activateGoal(nextGoal.id),
        new Promise((resolve) => setTimeout(resolve, 920)),
      ]);
      setGoals((current) => current.map((item) => ({ ...item, is_active: item.id === updatedGoal.id })));
      notifyActiveGoalChanged(updatedGoal);
      setOpen(false);
    } finally {
      setTimeout(() => setSwitchingGoal(null), 260);
    }
  }

  return (
    <View style={[styles.header, { backgroundColor: theme.page, borderBottomColor: theme.primarySoft }]}>
      <Pressable style={styles.headerButton} onPress={openSwitcher}>
        <View style={[styles.headerIcon, { backgroundColor: theme.primary }]}>
          <Feather color={theme.textOnPrimary} name="zap" size={15} />
        </View>
        <View style={styles.headerText}>
          <Image source={LOGO} style={styles.logo} resizeMode="contain" accessibilityLabel={STRINGS.app.name} />
          <Text numberOfLines={1} style={styles.headerSubtitle}>{goal ? getGoalLanguageName(goal) : STRINGS.app.subtitle}</Text>
        </View>
        {goal?.current_level && goal.current_level !== "NONE" ? (
          <Text style={[styles.levelPill, { backgroundColor: theme.primarySoft, color: theme.primaryDark }]}>{goal.current_level}</Text>
        ) : null}
        <Feather color={COLORS.gray400} name="chevron-down" size={16} />
      </Pressable>

      <AreaSwitcherModal
        activeGoal={goal}
        goals={goals}
        loading={loading}
        open={open}
        switching={Boolean(switchingGoal)}
        onActivate={activateGoal}
        onClose={() => setOpen(false)}
      />
      {switchingGoal ? <AreaSwitchTransition goal={switchingGoal} /> : null}
    </View>
  );
}

function AreaSwitcherModal({
  activeGoal,
  goals,
  loading,
  open,
  switching,
  onActivate,
  onClose,
}: {
  activeGoal: Goal | null;
  goals: Goal[];
  loading: boolean;
  open: boolean;
  switching: boolean;
  onActivate: (goal: Goal) => void;
  onClose: () => void;
}) {
  return (
    <Modal animationType="fade" transparent visible={open} onRequestClose={onClose}>
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <Pressable style={styles.modalSheet} onPress={(event) => event.stopPropagation()}>
          <View style={styles.modalHeader}>
            <View>
              <Text style={styles.modalEyebrow}>{STRINGS.profile.activeCourse}</Text>
              <Text numberOfLines={1} style={styles.modalTitle}>
                {activeGoal ? getGoalLanguageName(activeGoal) : STRINGS.home.noActiveArea}
              </Text>
            </View>
            <Pressable accessibilityLabel={STRINGS.profile.close} style={styles.closeButton} onPress={onClose}>
              <Feather color={COLORS.gray500} name="x" size={18} />
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={styles.goalList}>
            {loading ? <Text style={styles.emptyState}>{STRINGS.profile.loading}</Text> : null}
            {!loading && goals.length === 0 ? <Text style={styles.emptyState}>{STRINGS.home.noActiveAreaDetail}</Text> : null}
            {!loading ? goals.map((item) => {
              const active = item.id === activeGoal?.id || item.is_active;
              const itemTheme = getStudyAreaTheme(item);
              const itemLevel = item.current_level && item.current_level !== "NONE" ? item.current_level : item.target_level;
              return (
                <Pressable
                  disabled={switching}
                  key={item.id}
                  onPress={() => onActivate(item)}
                  style={[
                    styles.goalOption,
                    active ? { backgroundColor: itemTheme.primary, borderColor: itemTheme.primary } : null,
                    switching ? styles.disabled : null,
                  ]}
                >
                  <NativeFlag code={item.target_language?.code ?? ""} />
                  <View style={styles.goalText}>
                    <Text numberOfLines={1} style={[styles.goalTitle, active ? { color: itemTheme.textOnPrimary } : null]}>{getGoalLanguageName(item)}</Text>
                    <Text numberOfLines={1} style={[styles.goalDetail, active ? { color: itemTheme.textOnPrimary } : null]}>
                      {STRINGS.profile.progressComplete(item.progress_percent)} - {itemLevel}
                    </Text>
                  </View>
                  {active ? (
                    <Feather color={itemTheme.textOnPrimary} name="check" size={18} />
                  ) : (
                    <Text style={[styles.useText, { color: itemTheme.primaryDark }]}>{STRINGS.profile.useArea}</Text>
                  )}
                </Pressable>
              );
            }) : null}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function AreaSwitchTransition({ goal }: { goal: Goal }) {
  const theme = getStudyAreaTheme(goal);
  const targetCode = goal.target_language?.code ?? theme.code;
  const opacity = useRef(new Animated.Value(0)).current;
  const panel = useRef(new Animated.Value(18)).current;
  const progress = useRef(new Animated.Value(0.12)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { duration: 260, toValue: 1, useNativeDriver: true }),
      Animated.timing(panel, { duration: 720, toValue: 0, useNativeDriver: true }),
      Animated.timing(progress, { duration: 860, toValue: 1, useNativeDriver: false }),
    ]).start();
  }, [opacity, panel, progress]);

  return (
    <Modal animationType="none" transparent visible>
      <Animated.View style={[styles.switchOverlay, { backgroundColor: theme.primary, opacity }]}>
        <Animated.View style={[styles.switchPanel, { transform: [{ translateY: panel }] }]}>
          <Text style={styles.switchBadge}>{STRINGS.profile.switchingArea}</Text>
          <View style={styles.switchLogoWrap}>
            <Image source={LOGO} style={styles.switchLogo} resizeMode="contain" accessibilityLabel={STRINGS.app.name} />
            <View style={styles.switchFlagWrap}><NativeFlag code={targetCode} large /></View>
          </View>
          <Text style={styles.switchTitle}>{STRINGS.profile.switchAreaTitle(getGoalLanguageName(goal))}</Text>
          <Text style={styles.switchDetail}>{STRINGS.profile.switchAreaDetail}</Text>
          <View style={styles.switchBar}>
            <Animated.View
              style={[
                styles.switchBarFill,
                {
                  width: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: ["12%", "100%"],
                  }),
                },
              ]}
            />
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

function NativeFlag({ code, large = false }: { code: string; large?: boolean }) {
  const flag = getFlagImage(code, large ? "xl" : "sm");
  return <Image source={{ uri: flag.src }} style={large ? styles.flagLarge : styles.flag} />;
}

function getGoalLanguageName(goal: Goal) {
  const code = goal.target_language?.code ?? "";
  return STRINGS.languages[code as keyof typeof STRINGS.languages] ?? goal.target_language?.name ?? code;
}

const styles = StyleSheet.create({
  header: {
    borderBottomWidth: 1,
    paddingBottom: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.lg,
  },
  headerButton: {
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.sm,
    minHeight: 46,
  },
  headerIcon: {
    alignItems: "center",
    borderRadius: 8,
    height: 32,
    justifyContent: "center",
    width: 32,
  },
  headerText: {
    flex: 1,
    minWidth: 0,
  },
  logo: {
    height: 26,
    width: 86,
  },
  headerSubtitle: {
    color: COLORS.gray500,
    fontSize: FONT_SIZE.xs,
    fontWeight: "600",
  },
  levelPill: {
    borderRadius: RADIUS.full,
    fontSize: FONT_SIZE.xs,
    fontWeight: "800",
    overflow: "hidden",
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  modalOverlay: {
    backgroundColor: "rgba(15,23,42,0.46)",
    flex: 1,
    justifyContent: "flex-end",
    padding: SPACING.md,
  },
  modalSheet: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    gap: SPACING.md,
    maxHeight: "82%",
    padding: SPACING.md,
  },
  modalHeader: {
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.md,
    justifyContent: "space-between",
  },
  modalEyebrow: {
    color: COLORS.gray400,
    fontSize: FONT_SIZE.xs,
    fontWeight: "800",
    textTransform: "uppercase",
  },
  modalTitle: {
    color: COLORS.gray900,
    fontSize: FONT_SIZE.lg,
    fontWeight: "800",
    marginTop: 2,
  },
  closeButton: {
    alignItems: "center",
    backgroundColor: COLORS.gray50,
    borderRadius: 8,
    height: 36,
    justifyContent: "center",
    width: 36,
  },
  goalList: {
    gap: SPACING.sm,
    paddingBottom: SPACING.sm,
  },
  goalOption: {
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderColor: COLORS.gray200,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: "row",
    gap: SPACING.sm,
    minHeight: 58,
    padding: SPACING.sm,
  },
  goalText: {
    flex: 1,
    minWidth: 0,
  },
  goalTitle: {
    color: COLORS.gray900,
    fontSize: FONT_SIZE.sm,
    fontWeight: "800",
  },
  goalDetail: {
    color: COLORS.gray500,
    fontSize: FONT_SIZE.xs,
    fontWeight: "700",
    marginTop: 2,
  },
  useText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: "800",
  },
  emptyState: {
    backgroundColor: COLORS.gray50,
    borderRadius: 12,
    color: COLORS.gray500,
    fontSize: FONT_SIZE.sm,
    fontWeight: "600",
    padding: SPACING.md,
  },
  disabled: {
    opacity: 0.72,
  },
  flag: {
    borderRadius: RADIUS.xs,
    height: 18,
    width: 28,
  },
  flagLarge: {
    borderRadius: RADIUS.xs,
    height: 32,
    width: 48,
  },
  switchOverlay: {
    alignItems: "center",
    bottom: 0,
    justifyContent: "center",
    left: 0,
    padding: SPACING["2xl"],
    position: "absolute",
    right: 0,
    top: 0,
    zIndex: 20,
  },
  switchPanel: {
    alignItems: "center",
    gap: SPACING.md,
    maxWidth: 340,
    width: "100%",
  },
  switchBadge: {
    borderColor: "rgba(255,255,255,0.28)",
    borderRadius: RADIUS.full,
    borderWidth: 1,
    color: "rgba(255,255,255,0.82)",
    fontSize: FONT_SIZE.xs,
    fontWeight: "800",
    overflow: "hidden",
    paddingHorizontal: 12,
    paddingVertical: 5,
    textTransform: "uppercase",
  },
  switchLogoWrap: {
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.96)",
    borderRadius: RADIUS.xl,
    height: 132,
    justifyContent: "center",
    marginVertical: SPACING.xs,
    position: "relative",
    width: 132,
  },
  switchLogo: {
    height: 58,
    width: 96,
  },
  switchFlagWrap: {
    bottom: 18,
    position: "absolute",
    right: -14,
  },
  switchTitle: {
    color: COLORS.white,
    fontSize: FONT_SIZE["2xl"],
    fontWeight: "900",
    lineHeight: 30,
    textAlign: "center",
  },
  switchDetail: {
    color: "rgba(255,255,255,0.8)",
    fontSize: FONT_SIZE.sm,
    fontWeight: "600",
    lineHeight: 20,
    textAlign: "center",
  },
  switchBar: {
    backgroundColor: "rgba(255,255,255,0.22)",
    borderRadius: RADIUS.full,
    height: 7,
    marginTop: SPACING.xs,
    overflow: "hidden",
    width: 188,
  },
  switchBarFill: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.full,
    height: "100%",
  },
});
