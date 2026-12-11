"use client";

import {
  STRINGS,
  authService,
  contentService,
  getStudyAreaTheme,
  getStudyAreaThemeVars,
  notifyActiveGoalChanged,
  ROUTES,
  useActiveGoal,
} from "@linguaflow/shared-core";
import type { Goal, User } from "@linguaflow/shared-core";
import { BookMarked, BookOpen, Check, ChevronDown, ChevronRight, CircleUser, Flame, LayoutDashboard, LogOut, Plus, Swords, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { LangFlag } from "@/src/components/shared";
import styles from "./AppShell.module.css";

const NAV_ITEMS = [
  { href: ROUTES.home, label: STRINGS.nav.home, icon: LayoutDashboard },
  { href: ROUTES.adventure, label: STRINGS.nav.adventure, icon: Swords },
  { href: ROUTES.study, label: STRINGS.nav.study, icon: BookOpen },
  { href: ROUTES.vocabulary, label: STRINGS.nav.vocabulary, icon: BookMarked },
  { href: ROUTES.account, label: STRINGS.nav.profile, icon: CircleUser },
];

const PUBLIC_PATHS = new Set<string>([ROUTES.login, ROUTES.onboarding]);

type ShellMode = "default" | "immersive-mobile" | "immersive-all";

function getShellMode(pathname: string): ShellMode {
  if (PUBLIC_PATHS.has(pathname)) return "immersive-all";
  if (pathname.startsWith(`${ROUTES.adventure}/`)) return "immersive-all";
  if (pathname === ROUTES.history) return "immersive-mobile";
  return "default";
}

function getContentClass(pathname: string, isAdventureEntry: boolean) {
  if (isAdventureEntry) return styles.adventureContent;
  if (pathname === ROUTES.account) return styles.profileContent;
  if (pathname === ROUTES.history) return styles.historyContent;
  if (pathname === ROUTES.vocabulary) return styles.vocabularyContent;
  if (pathname === ROUTES.study) return styles.studyContent;
  if (pathname === ROUTES.home) return styles.homeContent;
  return "";
}

function getGoalLanguageName(goal: Goal) {
  if (!goal.target_language) return STRINGS.home.noActiveArea;
  return goal.target_language.code
    ? STRINGS.languages[goal.target_language.code as keyof typeof STRINGS.languages] ?? goal.target_language.name
    : goal.target_language.name;
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [areaModalOpen, setAreaModalOpen] = useState(false);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [goalsLoading, setGoalsLoading] = useState(false);
  const [switchingGoal, setSwitchingGoal] = useState<Goal | null>(null);
  const { goal } = useActiveGoal();

  const shellMode = getShellMode(pathname);
  const isPublic = shellMode === "immersive-all" && PUBLIC_PATHS.has(pathname);
  const isAdventureEntry = pathname === ROUTES.adventure;
  const isImmersive = shellMode === "immersive-all";
  const hideMobileChrome = shellMode === "immersive-mobile";

  useEffect(() => {
    if (isPublic || isImmersive) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    async function loadShell() {
      setLoading(true);
      try {
        const nextUser = await authService.me();
        if (!cancelled) setUser(nextUser);
      } catch {
        if (!cancelled) setUser(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadShell();
    return () => {
      cancelled = true;
    };
  }, [isImmersive, isPublic, pathname]);

  const theme = useMemo(() => getStudyAreaTheme(goal), [goal]);
  const themeVars = getStudyAreaThemeVars(theme) as CSSProperties;
  const currentLevel = goal?.current_level && goal.current_level !== "NONE" ? goal.current_level : null;
  const contentClass = getContentClass(pathname, isAdventureEntry);

  if (isPublic || isImmersive) return <>{children}</>;
  if (loading) return <>{children}</>;

  async function openAreaModal() {
    setAreaModalOpen(true);
    setGoalsLoading(true);
    try {
      setGoals(await contentService.listGoals());
    } finally {
      setGoalsLoading(false);
    }
  }

  async function activateGoal(nextGoal: Goal) {
    if (nextGoal.id === goal?.id) {
      setAreaModalOpen(false);
      return;
    }
    setSwitchingGoal(nextGoal);
    const fallbackTimer = window.setTimeout(() => setSwitchingGoal(null), 2600);
    try {
      const [updatedGoal] = await Promise.all([
        contentService.activateGoal(nextGoal.id),
        new Promise((resolve) => window.setTimeout(resolve, 980)),
      ]);
      setGoals((current) => current.map((item) => ({ ...item, is_active: item.id === updatedGoal.id })));
      notifyActiveGoalChanged(updatedGoal);
      router.refresh();
      setAreaModalOpen(false);
    } finally {
      window.clearTimeout(fallbackTimer);
      window.setTimeout(() => setSwitchingGoal(null), 420);
    }
  }

  function logout() {
    authService.logout();
    router.replace(ROUTES.login);
  }

  return (
    <div className={`${styles.shell} ${hideMobileChrome ? styles.hideMobileChrome : ""}`} style={themeVars}>
      <header className={styles.mobileHeader}>
        <button className={styles.mobileBrand} onClick={openAreaModal} type="button">
          <span className={styles.mobileIcon}><Flame size={16} /></span>
          <span className={styles.mobileText}>
            <img alt={STRINGS.app.name} className={styles.logo} src="/lang-plus.svg" />
            <span>{goal ? theme.label : STRINGS.app.subtitle}</span>
          </span>
          {currentLevel ? <small>{currentLevel}</small> : null}
          <ChevronDown size={14} />
        </button>
      </header>

      {areaModalOpen ? (
        <div className={styles.mobileAreaOverlay} onClick={() => setAreaModalOpen(false)}>
          <section className={styles.mobileAreaPanel} onClick={(event) => event.stopPropagation()}>
            <div className={styles.mobileAreaHeader}>
              <div>
                <strong>{STRINGS.profile.activeCourse}</strong>
                <span>{goal ? theme.label : STRINGS.home.noActiveArea}</span>
              </div>
              <button aria-label={STRINGS.profile.close} className={styles.mobileAreaIconButton} onClick={() => setAreaModalOpen(false)} type="button">
                <X size={16} />
              </button>
            </div>

            <div className={styles.mobileAreaList}>
              {goalsLoading ? <p className={styles.mobileAreaState}>{STRINGS.profile.loading}</p> : null}
              {!goalsLoading && goals.length === 0 ? <p className={styles.mobileAreaState}>{STRINGS.home.noActiveAreaDetail}</p> : null}
              {!goalsLoading ? goals.map((item) => {
                const active = item.id === goal?.id || item.is_active;
                const itemLevel = item.current_level && item.current_level !== "NONE" ? item.current_level : item.target_level;
                return (
                  <button className={active ? styles.activeMobileArea : styles.mobileAreaOption} disabled={switchingGoal !== null} key={item.id} onClick={() => activateGoal(item)} type="button">
                    {item.target_language?.code ? <LangFlag code={item.target_language.code} size="sm" /> : <span className={styles.areaDot} />}
                    <span className={styles.mobileAreaText}>
                      <strong>{getGoalLanguageName(item)}</strong>
                      <small>{STRINGS.profile.progressComplete(item.progress_percent)} - {itemLevel}</small>
                    </span>
                    {active ? <Check size={16} /> : <span>{STRINGS.profile.useArea}</span>}
                  </button>
                );
              }) : null}
            </div>

            <Link className={styles.mobileAreaManage} href={ROUTES.account} onClick={() => setAreaModalOpen(false)}>
              <Plus size={16} />
              <span>{STRINGS.profile.addArea}</span>
            </Link>
          </section>
        </div>
      ) : null}

      <aside className={styles.sidebar}>
        <div className={styles.sidebarTop}>
          <img alt={STRINGS.app.name} className={styles.sidebarLogo} src="/lang-plus.svg" />
          <p>{STRINGS.app.subtitle}</p>
        </div>

        <nav className={styles.sidebarNav}>
          {NAV_ITEMS.map((item) => {
            const active = item.href === ROUTES.home ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link className={active ? styles.activeNavItem : styles.navItem} href={item.href} key={item.href}>
                <span className={styles.navLabel}><item.icon size={16} />{item.label}</span>
                {active ? <ChevronRight className={styles.chevron} size={14} /> : null}
              </Link>
            );
          })}
        </nav>

        <div className={styles.sidebarFooter}>
          <button className={styles.areaButton} onClick={openAreaModal} type="button">
            {goal?.target_language?.code ? <LangFlag code={goal.target_language.code} size="sm" /> : <span className={styles.areaDot} />}
            <span>
              <strong>{goal ? theme.label : STRINGS.home.headline}</strong>
              <small>{currentLevel ?? (goal ? goal.target_level : STRINGS.app.subtitle)}</small>
            </span>
            <ChevronDown size={14} />
          </button>

          <div className={styles.userRow}>
            <span className={styles.avatar}>{user?.username?.charAt(0).toUpperCase() ?? "?"}</span>
            <span className={styles.username}>{user?.username ?? (loading ? STRINGS.app.loading : STRINGS.nav.profile)}</span>
            <button aria-label={STRINGS.admin.app.logout} className={styles.logoutButton} onClick={logout} type="button">
              <LogOut size={13} />
            </button>
          </div>
        </div>
      </aside>

      <main className={`${styles.main} ${isAdventureEntry ? styles.adventureMain : ""}`}>
        <div className={`${styles.content} ${contentClass}`}>{children}</div>
      </main>

      <nav className={styles.bottomNav}>
        {NAV_ITEMS.map((item) => {
          const active = item.href === ROUTES.home ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link className={active ? styles.activeBottomItem : styles.bottomItem} href={item.href} key={item.href}>
              <span><item.icon size={18} /></span>
              <small>{item.label}</small>
            </Link>
          );
        })}
      </nav>

      {switchingGoal ? <AreaSwitchTransition goal={switchingGoal} /> : null}
    </div>
  );
}

function AreaSwitchTransition({ goal }: { goal: Goal }) {
  const theme = getStudyAreaTheme(goal);
  const themeVars = getStudyAreaThemeVars(theme) as CSSProperties;
  const targetCode = goal.target_language?.code ?? theme.code;

  return (
    <section aria-live="polite" className={styles.switchOverlay} style={themeVars}>
      <div className={styles.switchPanel}>
        <span className={styles.switchBadge}>{STRINGS.profile.switchingArea}</span>
        <div className={styles.switchLogoWrap}>
          <img alt={STRINGS.app.name} className={styles.switchLogo} src="/lang-plus.svg" />
          <LangFlag code={targetCode} size="lg" className={styles.switchFlag} />
        </div>
        <h2>{STRINGS.profile.switchAreaTitle(getGoalLanguageName(goal))}</h2>
        <p>{STRINGS.profile.switchAreaDetail}</p>
        <div className={styles.switchBar}><span /></div>
      </div>
    </section>
  );
}
