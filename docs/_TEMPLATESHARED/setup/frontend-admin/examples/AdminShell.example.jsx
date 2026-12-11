import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { STRINGS } from '@project/shared-core';
import AdminSidebarMenu from './AdminSidebarMenu.example';
import AdminTopBar from './AdminTopBar.example';
import AdminBreadcrumbs from '../../shared/layout/AdminBreadcrumbs/AdminBreadcrumbs';
import styles from './AdminShell.module.css';

const AdminShell = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const closeMobileSidebar = () => {
    setSidebarCollapsed(true);
  };

  return (
    <div className={styles.shell}>
      {!sidebarCollapsed && (
        <button
          type="button"
          className={styles.backdrop}
          aria-label={STRINGS.admin.layout.closeMenu}
          onClick={closeMobileSidebar}
        />
      )}

      <AdminSidebarMenu
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((current) => !current)}
        onNavigate={closeMobileSidebar}
      />

      <div className={`${styles.main} ${sidebarCollapsed ? styles.expanded : ''}`}>
        <AdminTopBar
          sidebarCollapsed={sidebarCollapsed}
          onToggleSidebar={() => setSidebarCollapsed((current) => !current)}
        />

        <div className={styles.contentWrapper}>
          <AdminBreadcrumbs />
          <main className={styles.content}>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminShell;
