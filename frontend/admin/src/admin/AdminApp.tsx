import { STRINGS } from "@linguaflow/shared-core";
import { useEffect, useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { contentConfig } from "./apps/content/config";
import { goalsConfig } from "./apps/goals/config";
import { learningConfig } from "./apps/learning/config";
import { progressConfig } from "./apps/progress/config";
import { systemConfig } from "./apps/system/config";
import type { AdminAdventure, AdminContent, AdminGoal, AdminLearningDetail, AdminProgressDetail, AdminSummary, AdminUser } from "../types/admin";
import type { AdminAppConfig } from "./shared/types";
import { adminApi } from "./shared/services/api";

type RouteKey = "command" | "learners" | "learnerDetail" | "goals" | "content" | "learning" | "adventure" | "adventureDetail" | "progress" | "business" | "system" | "account";
type AdminGroup = "overview" | "operations" | "content" | "strategy" | "system";
type TabKey = "overview" | "profile" | "goals" | "progress" | "adventure" | "system" | "sections" | "rewards" | "linkedStudy" | "assumptions" | "scenarios";

interface AdminDataset {
  adventure: AdminAdventure | null;
  content: AdminContent | null;
  goals: AdminGoal[];
  learning: AdminLearningDetail | null;
  progress: AdminProgressDetail | null;
  summary: AdminSummary | null;
  users: AdminUser[];
}

interface RouteState {
  key: RouteKey;
  id?: string;
}

const EMPTY_DATASET: AdminDataset = {
  adventure: null,
  content: null,
  goals: [],
  learning: null,
  progress: null,
  summary: null,
  users: [],
};

function parseRoute(pathname = window.location.pathname): RouteState {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] === "learners" && parts[1]) return { key: "learnerDetail", id: parts[1] };
  if (parts[0] === "learners") return { key: "learners" };
  if (parts[0] === "goals") return { key: "goals" };
  if (parts[0] === "content") return { key: "content" };
  if (parts[0] === "learning") return { key: "learning" };
  if (parts[0] === "adventure" && parts[1] === "phases" && parts[2]) return { key: "adventureDetail", id: parts[2] };
  if (parts[0] === "adventure") return { key: "adventure" };
  if (parts[0] === "progress") return { key: "progress" };
  if (parts[0] === "business-model") return { key: "business" };
  if (parts[0] === "system") return { key: "system" };
  if (parts[0] === "account") return { key: "account" };
  return { key: "command" };
}

const routePath = {
  command: "/",
  learners: "/learners",
  goals: "/goals",
  content: "/content",
  learning: "/learning",
  adventure: "/adventure",
  progress: "/progress",
  business: "/business-model",
  system: "/system",
  account: "/account",
};

export function AdminApp() {
  const [route, setRoute] = useState<RouteState>(() => parseRoute());
  const [authenticated, setAuthenticated] = useState(adminApi.isAuthenticated());
  const [data, setData] = useState<AdminDataset>(EMPTY_DATASET);
  const [loading, setLoading] = useState(false);
  const [bootstrapped, setBootstrapped] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const syncRoute = () => setRoute(parseRoute());
    window.addEventListener("popstate", syncRoute);
    return () => window.removeEventListener("popstate", syncRoute);
  }, []);

  useEffect(() => {
    if (authenticated) void loadDashboard();
  }, [authenticated]);

  async function loadDashboard() {
    setLoading(true);
    setError(null);
    try {
      const dashboard = await adminApi.dashboard();
      setData({
        adventure: dashboard.adventure,
        content: dashboard.content,
        goals: dashboard.goals,
        learning: dashboard.learning,
        progress: dashboard.progress,
        summary: dashboard.summary,
        users: dashboard.users,
      });
      setBootstrapped(true);
    } catch (currentError) {
      setError(currentError instanceof Error ? currentError.message : STRINGS.admin.auth.loadError);
      if (currentError instanceof Error && currentError.message === STRINGS.admin.auth.forbidden) {
        adminApi.logout();
        setAuthenticated(false);
      }
    } finally {
      setLoading(false);
    }
  }

  function navigate(nextPath: string) {
    window.history.pushState({}, "", nextPath);
    setRoute(parseRoute(nextPath));
    setQuery("");
    setDrawerOpen(false);
  }

  function logout() {
    adminApi.logout();
    setAuthenticated(false);
    setBootstrapped(false);
    setData(EMPTY_DATASET);
    navigate("/");
  }

  if (!authenticated) {
    return <LoginScreen onAuthenticated={() => setAuthenticated(true)} />;
  }

  const routeMeta = getRouteMeta(route, data);

  return (
    <AdminShell
      collapsed={sidebarCollapsed}
      dataStatus={error ? "error" : bootstrapped ? "connected" : "planned"}
      drawerOpen={drawerOpen}
      loading={loading}
      query={query}
      route={route}
      routeTitle={routeMeta.title}
      onCollapse={() => setSidebarCollapsed((value) => !value)}
      onDrawerClose={() => setDrawerOpen(false)}
      onDrawerOpen={() => setDrawerOpen(true)}
      onLogout={logout}
      onNavigate={navigate}
      onQueryChange={setQuery}
      onRefresh={loadDashboard}
    >
      {error ? <EmptyState tone="warning" title={STRINGS.admin.states.loadFailed} description={error} /> : null}
      <AdminBreadcrumbs items={routeMeta.breadcrumbs} onNavigate={navigate} />
      {renderRoute(route, data, query, navigate, loading)}
    </AdminShell>
  );
}

function renderRoute(route: RouteState, data: AdminDataset, query: string, navigate: (path: string) => void, loading: boolean) {
  if (route.key === "learners") return <LearnersListPage data={data} loading={loading} navigate={navigate} query={query} />;
  if (route.key === "learnerDetail") return <LearnerDetailPage data={data} id={route.id} loading={loading} navigate={navigate} />;
  if (route.key === "goals") return <ConfigListPage config={goalsConfig} data={data} loading={loading} query={query} />;
  if (route.key === "content") return <ConfigListPage config={contentConfig} data={data} loading={loading} query={query} />;
  if (route.key === "learning") return <ConfigListPage config={learningConfig} data={data} loading={loading} query={query} />;
  if (route.key === "adventure") return <AdventureContentPage data={data} loading={loading} navigate={navigate} query={query} />;
  if (route.key === "adventureDetail") return <AdventurePhaseDetailPage data={data} id={route.id} loading={loading} navigate={navigate} />;
  if (route.key === "progress") return <ConfigListPage config={progressConfig} data={data} loading={loading} query={query} />;
  if (route.key === "business") return <BusinessModelPage />;
  if (route.key === "system") return <ConfigListPage config={systemConfig} data={data} loading={loading} query={query} />;
  if (route.key === "account") return <AccountPage />;
  return <CommandCenterPage data={data} loading={loading} navigate={navigate} />;
}

function LoginScreen({ onAuthenticated }: { onAuthenticated: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await adminApi.login(username, password);
      await adminApi.summary();
      onAuthenticated();
    } catch (currentError) {
      adminApi.logout();
      setError(currentError instanceof Error ? currentError.message : STRINGS.admin.auth.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-login">
      <form onSubmit={submit} className="admin-login-card">
        <Brand />
        <div>
          <h1>{STRINGS.admin.auth.title}</h1>
          <p>{STRINGS.admin.auth.description}</p>
        </div>
        <label className="admin-field">
          <span>{STRINGS.admin.auth.username}</span>
          <input value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" />
        </label>
        <label className="admin-field">
          <span>{STRINGS.admin.auth.password}</span>
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" />
        </label>
        {error ? <div className="admin-error">{error}</div> : null}
        <Button disabled={loading} type="submit">{loading ? STRINGS.admin.auth.submitting : STRINGS.admin.auth.submit}</Button>
      </form>
    </main>
  );
}

function AdminShell({
  children,
  collapsed,
  dataStatus,
  drawerOpen,
  loading,
  query,
  route,
  routeTitle,
  onCollapse,
  onDrawerClose,
  onDrawerOpen,
  onLogout,
  onNavigate,
  onQueryChange,
  onRefresh,
}: {
  children: ReactNode;
  collapsed: boolean;
  dataStatus: "connected" | "planned" | "error";
  drawerOpen: boolean;
  loading: boolean;
  query: string;
  route: RouteState;
  routeTitle: string;
  onCollapse: () => void;
  onDrawerClose: () => void;
  onDrawerOpen: () => void;
  onLogout: () => void;
  onNavigate: (path: string) => void;
  onQueryChange: (value: string) => void;
  onRefresh: () => void;
}) {
  return (
    <div className={`admin-shell ${collapsed ? "admin-shell-collapsed" : ""}`}>
      {drawerOpen ? <button aria-label={STRINGS.admin.layout.closeMenu} className="admin-backdrop" type="button" onClick={onDrawerClose} /> : null}
      <AdminSidebar collapsed={collapsed} drawerOpen={drawerOpen} route={route} onCollapse={onCollapse} onNavigate={onNavigate} />
      <main className="admin-main">
        <AdminTopBar
          dataStatus={dataStatus}
          loading={loading}
          query={query}
          routeTitle={routeTitle}
          onDrawerOpen={onDrawerOpen}
          onLogout={onLogout}
          onQueryChange={onQueryChange}
          onRefresh={onRefresh}
          onNavigate={onNavigate}
        />
        <section className="admin-content">{children}</section>
      </main>
    </div>
  );
}

function AdminSidebar({
  collapsed,
  drawerOpen,
  route,
  onCollapse,
  onNavigate,
}: {
  collapsed: boolean;
  drawerOpen: boolean;
  route: RouteState;
  onCollapse: () => void;
  onNavigate: (path: string) => void;
}) {
  const groups: Array<{ key: AdminGroup; items: Array<{ key: RouteKey; icon: string; label: string; path: string }> }> = [
    { key: "overview", items: [{ key: "command", icon: "CC", label: STRINGS.admin.commandCenter.title, path: routePath.command }] },
    { key: "operations", items: [
      { key: "learners", icon: "LR", label: STRINGS.admin.learners.title, path: routePath.learners },
      { key: "goals", icon: goalsConfig.icon, label: goalsConfig.title, path: routePath.goals },
      { key: "progress", icon: progressConfig.icon, label: progressConfig.title, path: routePath.progress },
    ] },
    { key: "content", items: [
      { key: "content", icon: contentConfig.icon, label: contentConfig.title, path: routePath.content },
      { key: "learning", icon: learningConfig.icon, label: learningConfig.title, path: routePath.learning },
      { key: "adventure", icon: "AD", label: STRINGS.admin.adventureOps.title, path: routePath.adventure },
    ] },
    { key: "strategy", items: [{ key: "business", icon: "BM", label: STRINGS.admin.businessModel.title, path: routePath.business }] },
    { key: "system", items: [
      { key: "system", icon: systemConfig.icon, label: systemConfig.title, path: routePath.system },
      { key: "account", icon: "AC", label: STRINGS.admin.account.title, path: routePath.account },
    ] },
  ];
  return (
    <aside className={`admin-sidebar ${drawerOpen ? "admin-sidebar-open" : ""}`}>
      <Brand collapsed={collapsed} />
      <nav className="admin-nav" aria-label={STRINGS.admin.layout.primaryNavigation}>
        {groups.map((group) => (
          <div className="admin-nav-group" key={group.key}>
            {!collapsed ? <p>{STRINGS.admin.groups[group.key]}</p> : null}
            {group.items.map((item) => (
              <button
                aria-label={item.label}
                className={isRouteActive(route, item.key) ? "active" : ""}
                key={item.key}
                title={item.label}
                type="button"
                onClick={() => onNavigate(item.path)}
              >
                <span>{item.icon}</span>
                {!collapsed ? <strong>{item.label}</strong> : null}
              </button>
            ))}
          </div>
        ))}
      </nav>
      <button className="admin-sidebar-collapse" type="button" onClick={onCollapse}>
        {collapsed ? STRINGS.admin.layout.expand : STRINGS.admin.layout.collapse}
      </button>
    </aside>
  );
}

function AdminTopBar({
  dataStatus,
  loading,
  query,
  routeTitle,
  onDrawerOpen,
  onLogout,
  onNavigate,
  onQueryChange,
  onRefresh,
}: {
  dataStatus: "connected" | "planned" | "error";
  loading: boolean;
  query: string;
  routeTitle: string;
  onDrawerOpen: () => void;
  onLogout: () => void;
  onNavigate: (path: string) => void;
  onQueryChange: (value: string) => void;
  onRefresh: () => void;
}) {
  return (
    <header className="admin-topbar">
      <button className="admin-icon-button admin-mobile-menu" type="button" onClick={onDrawerOpen} aria-label={STRINGS.admin.layout.openMenu}>☰</button>
      <div className="admin-topbar-title">
        <p>{STRINGS.admin.app.panel}</p>
        <h1>{routeTitle}</h1>
      </div>
      <label className="admin-search">
        <span>{STRINGS.admin.app.search}</span>
        <input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder={STRINGS.admin.layout.globalSearch} />
      </label>
      <StatusChip tone={dataStatus === "connected" ? "good" : dataStatus === "error" ? "warning" : "neutral"}>
        {dataStatus === "connected" ? STRINGS.admin.shared.status.connected : dataStatus === "error" ? STRINGS.admin.states.error : STRINGS.admin.shared.status.planned}
      </StatusChip>
      <Button variant="secondary" onClick={onRefresh}>{loading ? STRINGS.admin.app.loading : STRINGS.admin.app.refresh}</Button>
      <button className="admin-account-button" type="button" onClick={() => onNavigate(routePath.account)} aria-label={STRINGS.admin.account.title}>LF</button>
      <Button variant="ghost" onClick={onLogout}>{STRINGS.admin.app.logout}</Button>
    </header>
  );
}

function AdminBreadcrumbs({ items, onNavigate }: { items: Array<{ label: string; path?: string }>; onNavigate: (path: string) => void }) {
  return (
    <nav className="admin-breadcrumbs" aria-label={STRINGS.admin.layout.breadcrumbs}>
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`}>
          {item.path ? <button type="button" onClick={() => onNavigate(item.path!)}>{item.label}</button> : <strong>{item.label}</strong>}
        </span>
      ))}
    </nav>
  );
}

function CommandCenterPage({ data, loading, navigate }: { data: AdminDataset; loading: boolean; navigate: (path: string) => void }) {
  const summary = data.summary;
  if (loading && !summary) return <Spinner label={STRINGS.admin.app.loading} />;
  return (
    <Page title={STRINGS.admin.commandCenter.title} description={STRINGS.admin.commandCenter.description}>
      <section className="admin-metrics">
        <MetricCard label={STRINGS.admin.commandCenter.metrics.learners} value={summary?.users ?? 0} detail={STRINGS.admin.dashboard.staffUsers(summary?.staff_users ?? 0)} />
        <MetricCard label={STRINGS.admin.commandCenter.metrics.studyAreas} value={summary?.active_goals ?? 0} detail={STRINGS.admin.dashboard.totalGoals(summary?.goals ?? 0)} />
        <MetricCard label={STRINGS.admin.commandCenter.metrics.content} value={summary?.phrases ?? 0} detail={STRINGS.admin.dashboard.lessonCount(summary?.lessons ?? 0)} />
        <MetricCard label={STRINGS.admin.commandCenter.metrics.adventure} value={data.adventure?.phases.length ?? 0} detail={STRINGS.admin.dashboard.phaseDetail} />
      </section>
      <div className="admin-page-grid">
        <Card title={STRINGS.admin.commandCenter.contentHealth} description={STRINGS.admin.commandCenter.contentHealthDetail}>
          <QuickInfo label={STRINGS.admin.shared.fields.phrases} value={summary?.phrases ?? 0} />
          <QuickInfo label={STRINGS.admin.shared.fields.lessons} value={summary?.lessons ?? 0} />
          <QuickInfo label={STRINGS.admin.shared.fields.phases} value={data.adventure?.phases.length ?? 0} />
          <Button variant="secondary" onClick={() => navigate(routePath.adventure)}>{STRINGS.admin.actions.inspect}</Button>
        </Card>
        <Card title={STRINGS.admin.commandCenter.learnerHealth} description={STRINGS.admin.commandCenter.learnerHealthDetail}>
          <QuickInfo label={STRINGS.admin.shared.fields.activeUsers} value={data.users.filter((user) => user.is_active).length} />
          <QuickInfo label={STRINGS.admin.shared.fields.progress} value={summary?.progress_entries ?? 0} />
          <QuickInfo label={STRINGS.admin.shared.fields.review} value={summary?.favorites ?? 0} />
          <Button variant="secondary" onClick={() => navigate(routePath.learners)}>{STRINGS.admin.actions.inspect}</Button>
        </Card>
        <Card title={STRINGS.admin.commandCenter.systemStatus} description={STRINGS.admin.commandCenter.systemStatusDetail}>
          <QuickInfo label={STRINGS.admin.systemHealth.endpoints} value={7} />
          <QuickInfo label={STRINGS.admin.shared.fields.access} value={STRINGS.admin.auth.staffOnly} />
          <StatusChip tone="good">{STRINGS.admin.shared.status.connected}</StatusChip>
        </Card>
      </div>
    </Page>
  );
}

function LearnersListPage({ data, loading, navigate, query }: { data: AdminDataset; loading: boolean; navigate: (path: string) => void; query: string }) {
  const records = useAdminListController(data.users, query);
  if (loading && !data.users.length) return <Spinner label={STRINGS.admin.app.loading} />;
  return (
    <Page title={STRINGS.admin.learners.title} description={STRINGS.admin.learners.description}>
      <section className="admin-metrics">
        <MetricCard label={STRINGS.admin.learners.metrics.total} value={data.users.length} detail={STRINGS.admin.learners.metrics.totalDetail} />
        <MetricCard label={STRINGS.admin.learners.metrics.active} value={data.users.filter((user) => user.is_active).length} detail={STRINGS.admin.shared.status.active} />
        <MetricCard label={STRINGS.admin.learners.metrics.staff} value={data.users.filter((user) => user.is_staff).length} detail={STRINGS.admin.shared.status.staff} />
        <MetricCard label={STRINGS.admin.learners.metrics.inactive} value={data.users.filter((user) => !user.is_active).length} detail={STRINGS.admin.shared.status.inactive} />
      </section>
      <AdminTable
        columns={[
          { key: "username", label: STRINGS.admin.shared.fields.user, render: (user) => user.username },
          { key: "email", label: STRINGS.admin.shared.fields.email, render: (user) => user.email || STRINGS.admin.states.notProvided },
          { key: "access", label: STRINGS.admin.shared.fields.access, render: (user) => <StatusChip tone={user.is_staff ? "good" : "neutral"}>{user.is_staff ? STRINGS.admin.shared.status.staff : STRINGS.admin.shared.status.student}</StatusChip> },
          { key: "status", label: STRINGS.admin.shared.fields.status, render: (user) => <StatusChip tone={user.is_active ? "good" : "warning"}>{user.is_active ? STRINGS.admin.shared.status.active : STRINGS.admin.shared.status.inactive}</StatusChip> },
          { key: "goals", label: STRINGS.admin.learners.goals, render: (user) => user.goal_count },
          { key: "completions", label: STRINGS.admin.learners.completions, render: (user) => user.completion_count },
        ]}
        emptyLabel={STRINGS.admin.states.empty}
        records={records}
        onRowClick={(user) => navigate(`/learners/${user.id}`)}
      />
    </Page>
  );
}

function ConfigListPage<T>({ config, data, loading, query }: { config: AdminAppConfig<T>; data: AdminDataset; loading: boolean; query: string }) {
  const sourceRecords = config.getRecords(data);
  const records = useAdminListController(sourceRecords, query);
  const metrics = config.getMetrics?.(data) ?? [];

  if (loading && !sourceRecords.length) return <Spinner label={STRINGS.admin.app.loading} />;

  return (
    <Page title={config.title} description={config.description}>
      {metrics.length ? (
        <section className="admin-metrics">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} label={metric.label} value={metric.value} detail={metric.detail ?? config.description} />
          ))}
        </section>
      ) : null}
      <div className="admin-page-grid">
        <Card title={config.title} description={config.searchPlaceholder}>
          <ConfigTable columns={config.columns} records={records} />
        </Card>
        {config.renderAside ? <aside className="admin-stack">{config.renderAside(data)}</aside> : null}
      </div>
    </Page>
  );
}

function LearnerDetailPage({ data, id, loading, navigate }: { data: AdminDataset; id?: string; loading: boolean; navigate: (path: string) => void }) {
  const user = data.users.find((record) => String(record.id) === id);
  const goals = data.goals.filter((goal) => goal.user === user?.username);
  const [tab, setTab] = useState<TabKey>("profile");
  if (loading && !user) return <Spinner label={STRINGS.admin.app.loading} />;
  if (!user) return <EmptyState title={STRINGS.admin.learners.notFound} description={STRINGS.admin.states.recordMissing} />;
  return (
    <Page title={user.username} description={STRINGS.admin.learners.detailDescription} backLabel={STRINGS.admin.learners.title} onBack={() => navigate(routePath.learners)}>
      <IdentityHeader title={user.username} subtitle={user.email || STRINGS.admin.states.notProvided}>
        <StatusChip tone={user.is_staff ? "good" : "neutral"}>{user.is_staff ? STRINGS.admin.shared.status.staff : STRINGS.admin.shared.status.student}</StatusChip>
        <StatusChip tone={user.is_active ? "good" : "warning"}>{user.is_active ? STRINGS.admin.shared.status.active : STRINGS.admin.shared.status.inactive}</StatusChip>
      </IdentityHeader>
      <Tabs active={tab} tabs={[
        { key: "profile", label: STRINGS.admin.tabs.profile },
        { key: "goals", label: STRINGS.admin.tabs.goals },
        { key: "progress", label: STRINGS.admin.tabs.progress },
        { key: "adventure", label: STRINGS.admin.tabs.adventure },
        { key: "system", label: STRINGS.admin.tabs.system },
      ]} onChange={(next) => setTab(next as TabKey)} />
      {tab === "profile" ? <Card title={STRINGS.admin.tabs.profile}><QuickInfo label={STRINGS.admin.shared.fields.id} value={user.id} /><QuickInfo label={STRINGS.admin.shared.fields.created} value={formatDate(user.date_joined)} /><QuickInfo label={STRINGS.admin.learners.completions} value={user.completion_count} /></Card> : null}
      {tab === "goals" ? <Card title={STRINGS.admin.tabs.goals}>{goals.length ? goals.map((goal) => <QuickInfo key={goal.id} label={`${goal.source_language} -> ${goal.target_language}`} value={`${goal.current_level} -> ${goal.target_level}`} />) : <EmptyState title={STRINGS.admin.states.empty} description={STRINGS.admin.learners.noGoals} />}</Card> : null}
      {tab === "progress" ? <Card title={STRINGS.admin.tabs.progress}><QuickInfo label={STRINGS.admin.learners.completions} value={user.completion_count} /><QuickInfo label={STRINGS.admin.shared.fields.progress} value={STRINGS.admin.permissions.readOnly} /></Card> : null}
      {tab === "adventure" ? <Card title={STRINGS.admin.tabs.adventure}><QuickInfo label={STRINGS.admin.shared.fields.phases} value={data.adventure?.phases.length ?? 0} /><QuickInfo label={STRINGS.admin.shared.fields.status} value={STRINGS.admin.permissions.plannedDetail} /></Card> : null}
      {tab === "system" ? <Card title={STRINGS.admin.tabs.system}><QuickInfo label={STRINGS.admin.shared.fields.entity} value="accounts.User" /><QuickInfo label={STRINGS.admin.shared.fields.access} value={STRINGS.admin.auth.staffOnly} /></Card> : null}
    </Page>
  );
}

function AdventureContentPage({ data, loading, navigate, query }: { data: AdminDataset; loading: boolean; navigate: (path: string) => void; query: string }) {
  const adventure = data.adventure;
  const records = useAdminListController(adventure?.phases ?? [], query);
  if (loading && !adventure) return <Spinner label={STRINGS.admin.app.loading} />;
  return (
    <Page title={STRINGS.admin.adventureOps.title} description={STRINGS.admin.adventureOps.description}>
      <section className="admin-metrics">
        <MetricCard label={STRINGS.admin.adventureOps.metrics.chapters} value={adventure?.chapters.length ?? 0} detail={STRINGS.admin.shared.fields.chapter} />
        <MetricCard label={STRINGS.admin.adventureOps.metrics.phases} value={adventure?.phases.length ?? 0} detail={STRINGS.admin.shared.fields.phases} />
        <MetricCard label={STRINGS.admin.adventureOps.metrics.sections} value={adventure?.sections.length ?? 0} detail={STRINGS.admin.adventureOps.sections} />
        <MetricCard label={STRINGS.admin.adventureOps.metrics.rewards} value={adventure?.items.length ?? 0} detail={STRINGS.admin.adventureOps.items} />
      </section>
      <AdminTable
        columns={[
          { key: "number", label: STRINGS.admin.adventureOps.phase, render: (phase) => phase.number },
          { key: "title", label: STRINGS.admin.shared.fields.title, render: (phase) => phase.title },
          { key: "chapter", label: STRINGS.admin.shared.fields.chapter, render: (phase) => phase.chapter },
          { key: "type", label: STRINGS.admin.shared.fields.type, render: (phase) => <StatusChip tone={phase.has_chest ? "good" : "neutral"}>{phase.phase_type}</StatusChip> },
          { key: "sections", label: STRINGS.admin.adventureOps.sections, render: (phase) => phase.section_count },
          { key: "chest", label: STRINGS.admin.adventureOps.chest, render: (phase) => phase.has_chest ? phase.chest_tier : STRINGS.admin.shared.status.no },
        ]}
        emptyLabel={STRINGS.admin.states.empty}
        records={records}
        onRowClick={(phase) => navigate(`/adventure/phases/${phase.id}`)}
      />
    </Page>
  );
}

function AdventurePhaseDetailPage({ data, id, loading, navigate }: { data: AdminDataset; id?: string; loading: boolean; navigate: (path: string) => void }) {
  const phase = data.adventure?.phases.find((record) => String(record.id) === id);
  const sections = data.adventure?.sections.filter((section) => section.phase === phase?.number) ?? [];
  const [tab, setTab] = useState<TabKey>("overview");
  if (loading && !phase) return <Spinner label={STRINGS.admin.app.loading} />;
  if (!phase) return <EmptyState title={STRINGS.admin.adventureOps.notFound} description={STRINGS.admin.states.recordMissing} />;
  return (
    <Page title={phase.title} description={`${STRINGS.admin.adventureOps.phase} ${phase.number}`} backLabel={STRINGS.admin.adventureOps.title} onBack={() => navigate(routePath.adventure)}>
      <IdentityHeader title={phase.title} subtitle={`${phase.language} / ${phase.chapter}`}>
        <StatusChip tone={phase.has_chest ? "good" : "neutral"}>{phase.has_chest ? phase.chest_tier : STRINGS.admin.shared.status.planned}</StatusChip>
        <StatusChip tone="neutral">{phase.phase_type}</StatusChip>
      </IdentityHeader>
      <Tabs active={tab} tabs={[
        { key: "overview", label: STRINGS.admin.tabs.overview },
        { key: "sections", label: STRINGS.admin.tabs.sections },
        { key: "rewards", label: STRINGS.admin.tabs.rewards },
        { key: "linkedStudy", label: STRINGS.admin.tabs.linkedStudy },
        { key: "system", label: STRINGS.admin.tabs.system },
      ]} onChange={(next) => setTab(next as TabKey)} />
      {tab === "overview" ? <Card title={STRINGS.admin.tabs.overview}><QuickInfo label={STRINGS.admin.shared.fields.scenario} value={phase.scenario_slug} /><QuickInfo label={STRINGS.admin.shared.fields.phrases} value={phase.phrase_count} /><QuickInfo label={STRINGS.admin.adventureOps.sections} value={phase.section_count} /></Card> : null}
      {tab === "sections" ? <Card title={STRINGS.admin.tabs.sections}>{sections.map((section) => <QuickInfo key={section.id} label={`${STRINGS.admin.adventureOps.section} ${section.section_number}`} value={`${section.section_type} / ${section.step_count}`} />)}</Card> : null}
      {tab === "rewards" ? <Card title={STRINGS.admin.tabs.rewards}><QuickInfo label={STRINGS.admin.adventureOps.chest} value={phase.has_chest ? phase.chest_tier : STRINGS.admin.permissions.backendMissing} /><QuickInfo label={STRINGS.admin.adventureOps.items} value={data.adventure?.items.filter((item) => item.source_phase === phase.number).length ?? 0} /></Card> : null}
      {tab === "linkedStudy" ? <Card title={STRINGS.admin.tabs.linkedStudy}><QuickInfo label={STRINGS.admin.shared.fields.scenario} value={phase.scenario_slug} /><QuickInfo label={STRINGS.admin.permissions.status} value={STRINGS.admin.permissions.readOnly} /></Card> : null}
      {tab === "system" ? <Card title={STRINGS.admin.tabs.system}><QuickInfo label={STRINGS.admin.shared.fields.entity} value="adventure.AdventurePhase" /><QuickInfo label={STRINGS.admin.shared.fields.id} value={phase.id} /></Card> : null}
    </Page>
  );
}

function BusinessModelPage() {
  const controller = useBusinessModelController();
  return (
    <Page title={STRINGS.admin.businessModel.title} description={STRINGS.admin.businessModel.description}>
      <section className="admin-metrics">
        <MetricCard label={STRINGS.admin.businessPlan.mrr} value={formatCurrency(controller.projection.mrr)} detail={STRINGS.admin.businessPlan.projectionOnly} />
        <MetricCard label={STRINGS.admin.businessPlan.netMonthly} value={formatCurrency(controller.projection.netMonthly)} detail={STRINGS.admin.businessPlan.costs} />
        <MetricCard label={STRINGS.admin.businessPlan.runwayMonths} value={controller.projection.runwayMonths.toFixed(1)} detail={STRINGS.admin.businessPlan.runwayDetail} />
        <MetricCard label={STRINGS.admin.businessPlan.payback} value={controller.projection.paybackMonths.toFixed(1)} detail={STRINGS.admin.businessPlan.assumptionsDetail} />
      </section>
      <div className="admin-page-grid">
        <Card title={STRINGS.admin.businessPlan.assumptions} description={STRINGS.admin.businessPlan.projectionOnly}>
          <Tabs active={controller.scenario} tabs={controller.scenarios.map((scenario) => ({ key: scenario.key, label: scenario.label }))} onChange={controller.setScenario} />
          {controller.assumptionRows.map((row) => <QuickInfo key={row.label} label={row.label} value={row.value} />)}
          <Button variant="secondary" onClick={controller.reset}>{STRINGS.admin.actions.reset}</Button>
        </Card>
        <Card title={STRINGS.admin.businessPlan.validation} description={STRINGS.admin.businessPlan.nextBillingStep}>
          {controller.validationRows.map((row) => <QuickInfo key={row.label} label={row.label} value={row.value} />)}
          <StatusChip tone="warning">{STRINGS.admin.businessPlan.projectionOnly}</StatusChip>
        </Card>
      </div>
    </Page>
  );
}

function AccountPage() {
  return (
    <Page title={STRINGS.admin.account.title} description={STRINGS.admin.account.description}>
      <Card title={STRINGS.admin.account.session}>
        <QuickInfo label={STRINGS.admin.shared.fields.access} value={STRINGS.admin.auth.staffOnly} />
        <QuickInfo label={STRINGS.admin.permissions.status} value={STRINGS.admin.permissions.backendEnforced} />
        <StatusChip tone="good">{STRINGS.admin.shared.status.connected}</StatusChip>
      </Card>
    </Page>
  );
}

function Page({ backLabel, children, description, onBack, title }: { backLabel?: string; children: ReactNode; description?: string; onBack?: () => void; title: string }) {
  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          {backLabel && onBack ? <button className="admin-back-button" type="button" onClick={onBack}>{backLabel}</button> : null}
          <h2>{title}</h2>
          {description ? <p>{description}</p> : null}
        </div>
      </div>
      {children}
    </div>
  );
}

function Button({ children, disabled, onClick, type = "button", variant = "primary" }: { children: ReactNode; disabled?: boolean; onClick?: () => void; type?: "button" | "submit"; variant?: "primary" | "secondary" | "ghost" }) {
  return <button className={`admin-button admin-button-${variant}`} disabled={disabled} type={type} onClick={onClick}>{children}</button>;
}

function Card({ children, description, title }: { children: ReactNode; description?: string; title: string }) {
  return <section className="admin-card"><div className="admin-card-header"><h3>{title}</h3>{description ? <p>{description}</p> : null}</div>{children}</section>;
}

function MetricCard({ detail, label, value }: { detail: ReactNode; label: string; value: ReactNode }) {
  return <article className="admin-metric-card"><span>{label}</span><strong>{value}</strong><small>{detail}</small></article>;
}

function QuickInfo({ label, value }: { label: string; value: ReactNode }) {
  return <div className="admin-quick-info"><span>{label}</span><strong>{value}</strong></div>;
}

function StatusChip({ children, tone = "neutral" }: { children: ReactNode; tone?: "good" | "warning" | "neutral" }) {
  return <span className={`admin-status-chip admin-status-${tone}`}>{children}</span>;
}

function Spinner({ label }: { label: string }) {
  return <div className="admin-spinner"><span />{label}</div>;
}

function EmptyState({ description, title, tone = "neutral" }: { description: string; title: string; tone?: "neutral" | "warning" }) {
  return <div className={`admin-empty admin-empty-${tone}`}><strong>{title}</strong><p>{description}</p></div>;
}

function Tabs({ active, tabs, onChange }: { active: string; tabs: Array<{ key: string; label: string }>; onChange: (key: string) => void }) {
  return <div className="admin-tabs">{tabs.map((tab) => <button className={active === tab.key ? "active" : ""} key={tab.key} type="button" onClick={() => onChange(tab.key)}>{tab.label}</button>)}</div>;
}

function IdentityHeader({ children, subtitle, title }: { children: ReactNode; subtitle: string; title: string }) {
  return <section className="admin-identity"><div className="admin-avatar">{title.slice(0, 2).toUpperCase()}</div><div><h3>{title}</h3><p>{subtitle}</p></div><div className="admin-identity-actions">{children}</div></section>;
}

function AdminTable<T>({ columns, emptyLabel, onRowClick, records }: { columns: Array<{ key: string; label: string; render: (record: T) => ReactNode }>; emptyLabel: string; onRowClick: (record: T) => void; records: T[] }) {
  if (!records.length) return <EmptyState title={emptyLabel} description={STRINGS.admin.states.adjustSearch} />;
  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead><tr>{columns.map((column) => <th key={column.key}>{column.label}</th>)}</tr></thead>
        <tbody>
          {records.map((record, index) => (
            <tr key={index} onClick={() => onRowClick(record)} tabIndex={0}>
              {columns.map((column) => <td key={column.key}>{column.render(record)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ConfigTable<T>({ columns, records }: { columns: AdminAppConfig<T>["columns"]; records: T[] }) {
  if (!records.length) return <EmptyState title={STRINGS.admin.states.empty} description={STRINGS.admin.states.adjustSearch} />;
  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead><tr>{columns.map((column) => <th key={column.key}>{column.label}</th>)}</tr></thead>
        <tbody>
          {records.map((record, index) => (
            <tr key={index}>
              {columns.map((column) => <td key={column.key}>{column.value(record)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Brand({ collapsed = false }: { collapsed?: boolean }) {
  return <div className="admin-brand"><div>LF</div>{!collapsed ? <span><strong>{STRINGS.admin.app.title}</strong><small>{STRINGS.admin.app.subtitle}</small></span> : null}</div>;
}

function useAdminListController<T>(records: T[], query: string) {
  return useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return records;
    return records.filter((record) => JSON.stringify(record).toLowerCase().includes(normalized));
  }, [records, query]);
}

function useBusinessModelController() {
  const scenarios = [
    { key: "pessimistic", label: STRINGS.admin.businessPlan.pessimistic, activeUsers: 500, conversion: 0.02, price: 39, costs: 6500, cac: 120, cash: 30000 },
    { key: "realistic", label: STRINGS.admin.businessPlan.realistic, activeUsers: 1800, conversion: 0.05, price: 49, costs: 11000, cac: 85, cash: 65000 },
    { key: "optimistic", label: STRINGS.admin.businessPlan.optimistic, activeUsers: 6000, conversion: 0.08, price: 59, costs: 22000, cac: 55, cash: 120000 },
  ];
  const [scenario, setScenario] = useState("realistic");
  const selected = scenarios.find((item) => item.key === scenario) ?? scenarios[1];
  const payingUsers = selected.activeUsers * selected.conversion;
  const mrr = payingUsers * selected.price;
  const netMonthly = mrr - selected.costs;
  const ltv = selected.price * 18;
  const projection = {
    ltv,
    mrr,
    netMonthly,
    paybackMonths: selected.cac / Math.max(1, selected.price),
    runwayMonths: netMonthly >= 0 ? 99 : selected.cash / Math.abs(netMonthly),
  };
  return {
    assumptionRows: [
      { label: STRINGS.admin.businessPlan.activeUsers, value: selected.activeUsers },
      { label: STRINGS.admin.businessPlan.conversion, value: `${(selected.conversion * 100).toFixed(1)}%` },
      { label: STRINGS.admin.businessPlan.monthlyPrice, value: formatCurrency(selected.price) },
      { label: STRINGS.admin.businessPlan.costs, value: formatCurrency(selected.costs) },
      { label: STRINGS.admin.businessPlan.cac, value: formatCurrency(selected.cac) },
    ],
    projection,
    reset: () => setScenario("realistic"),
    scenario,
    scenarios,
    setScenario,
    validationRows: [
      { label: STRINGS.admin.businessPlan.payingUsers, value: Math.round(payingUsers) },
      { label: STRINGS.admin.businessPlan.grossMargin, value: `${Math.max(0, (netMonthly / Math.max(1, mrr)) * 100).toFixed(1)}%` },
      { label: STRINGS.admin.businessPlan.ltv, value: formatCurrency(ltv) },
      { label: STRINGS.admin.businessPlan.risk, value: selected.key === "pessimistic" ? STRINGS.admin.businessPlan.high : selected.key === "optimistic" ? STRINGS.admin.businessPlan.low : STRINGS.admin.businessPlan.medium },
    ],
  };
}

function getRouteMeta(route: RouteState, data: AdminDataset) {
  if (route.key === "learnerDetail") {
    const user = data.users.find((record) => String(record.id) === route.id);
    return { title: user?.username ?? STRINGS.admin.learners.title, breadcrumbs: [{ label: STRINGS.admin.commandCenter.title, path: "/" }, { label: STRINGS.admin.learners.title, path: routePath.learners }, { label: user?.username ?? STRINGS.admin.states.detail }] };
  }
  if (route.key === "adventureDetail") {
    const phase = data.adventure?.phases.find((record) => String(record.id) === route.id);
    return { title: phase?.title ?? STRINGS.admin.adventureOps.title, breadcrumbs: [{ label: STRINGS.admin.commandCenter.title, path: "/" }, { label: STRINGS.admin.adventureOps.title, path: routePath.adventure }, { label: phase?.title ?? STRINGS.admin.states.detail }] };
  }
  const map = {
    account: STRINGS.admin.account.title,
    adventure: STRINGS.admin.adventureOps.title,
    business: STRINGS.admin.businessModel.title,
    command: STRINGS.admin.commandCenter.title,
    content: contentConfig.title,
    goals: goalsConfig.title,
    learning: learningConfig.title,
    learners: STRINGS.admin.learners.title,
    progress: progressConfig.title,
    system: systemConfig.title,
  } satisfies Record<Exclude<RouteKey, "learnerDetail" | "adventureDetail">, string>;
  return { title: map[route.key], breadcrumbs: [{ label: STRINGS.admin.commandCenter.title, path: "/" }, { label: map[route.key] }] };
}

function isRouteActive(route: RouteState, key: RouteKey) {
  if (key === "learners") return route.key === "learners" || route.key === "learnerDetail";
  if (key === "adventure") return route.key === "adventure" || route.key === "adventureDetail";
  return route.key === key;
}

function formatDate(value: string) {
  return value ? new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date(value)) : STRINGS.admin.states.notProvided;
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat(undefined, { currency: "USD", maximumFractionDigits: 0, style: "currency" }).format(value);
}
