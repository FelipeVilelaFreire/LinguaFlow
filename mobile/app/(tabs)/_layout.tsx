import { Tabs } from "expo-router";
import { COLORS, STRINGS, getStudyAreaTheme, useActiveGoal } from "@linguaflow/shared-core";

export default function TabsLayout() {
  const { goal } = useActiveGoal();
  const theme = getStudyAreaTheme(goal);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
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
