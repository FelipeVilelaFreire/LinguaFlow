import React from 'react';
import { NavLink } from 'react-router-dom';
import { STRINGS } from '@project/shared-core';
import styles from './AdminSidebarMenu.module.css';

const T = STRINGS.admin.navigation;
const B = STRINGS.admin.brand;

export const adminNavGroups = [
  {
    key: 'overview',
    label: T.groups.overview,
    items: [
      { key: 'dashboard', label: T.items.dashboard, icon: 'fa-gauge', to: '/admin' },
    ],
  },
  {
    key: 'operations',
    label: T.groups.operations,
    items: [
      { key: 'members', label: T.items.members, icon: 'fa-users', to: '/admin/members' },
      { key: 'content', label: T.items.content, icon: 'fa-layer-group', to: '/admin/content' },
      { key: 'orders', label: T.items.orders, icon: 'fa-receipt', to: '/admin/orders' },
    ],
  },
  {
    key: 'system',
    label: T.groups.system,
    items: [
      { key: 'audit', label: T.items.audit, icon: 'fa-clock-rotate-left', to: '/admin/audit' },
      { key: 'trash', label: T.items.trash, icon: 'fa-trash-can', to: '/admin/trash' },
    ],
  },
];

const AdminSidebarMenu = ({ collapsed = false, onToggle, onNavigate }) => (
  <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
    <header className={styles.header}>
      <div className={styles.brand}>
        <span className={styles.brandMark}>
          <i className={`fas ${B.icon}`} aria-hidden="true" />
        </span>
        <span className={styles.brandText}>
          <strong>{B.name}</strong>
          <small>{B.adminLabel}</small>
        </span>
      </div>
    </header>

    <nav className={styles.nav} aria-label={T.ariaLabel}>
      {adminNavGroups.map((group) => (
        <section key={group.key} className={styles.group}>
          {!collapsed && <h2 className={styles.groupLabel}>{group.label}</h2>}
          <ul className={styles.items}>
            {group.items.map((item) => (
              <li key={item.key}>
                <NavLink
                  to={item.to}
                  end={item.to === '/admin'}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    `${styles.item} ${isActive ? styles.active : ''}`
                  }
                  title={collapsed ? item.label : undefined}
                  aria-label={collapsed ? item.label : undefined}
                >
                  <i className={`fas ${item.icon}`} aria-hidden="true" />
                  {!collapsed && <span>{item.label}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </nav>

    <footer className={styles.footer}>
      <button
        type="button"
        className={styles.collapseButton}
        aria-label={collapsed ? T.expand : T.collapse}
        onClick={onToggle}
      >
        <i className={`fas fa-angle-${collapsed ? 'right' : 'left'}`} aria-hidden="true" />
      </button>
    </footer>
  </aside>
);

export default AdminSidebarMenu;
