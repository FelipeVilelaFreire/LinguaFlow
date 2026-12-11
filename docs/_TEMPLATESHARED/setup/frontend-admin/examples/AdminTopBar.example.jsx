import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { STRINGS } from '@project/shared-core';
import { useAdminAuth } from '../../shared/hooks/useAdminAuth';
import styles from './AdminTopBar.module.css';

const getInitials = (name) =>
  String(name || '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase() || 'AD';

const AdminTopBar = ({ onToggleSidebar }) => {
  const S = STRINGS.admin;
  const navigate = useNavigate();
  const { user, logout } = useAdminAuth();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const displayName = user?.displayName || user?.username || S.user.fallbackName;
  const roleLabel = user?.roleLabel || S.user.roles.admin;
  const avatarUrl = user?.avatarUrl || user?.profile?.avatarUrl;

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <header className={styles.topBar}>
      <div className={styles.left}>
        <button
          type="button"
          className={styles.menuButton}
          aria-label={S.layout.toggleMenu}
          onClick={onToggleSidebar}
        >
          <i className="fas fa-bars" aria-hidden="true" />
        </button>

        <label className={styles.search}>
          <i className="fas fa-search" aria-hidden="true" />
          <input placeholder={S.topBar.searchPlaceholder} />
          <kbd>{S.topBar.searchShortcut}</kbd>
        </label>
      </div>

      <div className={styles.right}>
        <button
          type="button"
          className={styles.iconButton}
          aria-label={S.notifications.title}
          onClick={() => setNotificationsOpen((open) => !open)}
        >
          <i className="fas fa-bell" aria-hidden="true" />
          <span className={styles.notificationDot} />
        </button>

        {notificationsOpen && (
          <div className={styles.dropdown}>
            <header className={styles.dropdownHeader}>
              <strong>{S.notifications.title}</strong>
              <button type="button">{S.notifications.markAllRead}</button>
            </header>
            <div className={styles.emptyDropdown}>{S.notifications.empty}</div>
          </div>
        )}

        <button type="button" className={styles.iconButton} aria-label={S.topBar.helpTitle}>
          <i className="fas fa-circle-question" aria-hidden="true" />
        </button>

        <div className={styles.account}>
          <button
            type="button"
            className={styles.accountButton}
            onClick={() => setUserMenuOpen((open) => !open)}
          >
            {avatarUrl ? (
              <img src={avatarUrl} alt={displayName} className={styles.avatar} />
            ) : (
              <span className={styles.avatarFallback}>{getInitials(displayName)}</span>
            )}
            <span className={styles.accountText}>
              <strong>{displayName}</strong>
              <small>{roleLabel}</small>
            </span>
            <i className="fas fa-chevron-down" aria-hidden="true" />
          </button>

          {userMenuOpen && (
            <div className={styles.dropdown}>
              <div className={styles.accountHeader}>
                {avatarUrl ? (
                  <img src={avatarUrl} alt={displayName} />
                ) : (
                  <span className={styles.avatarFallbackLarge}>{getInitials(displayName)}</span>
                )}
                <span>
                  <strong>{displayName}</strong>
                  <small>{user?.email || S.user.fallbackEmail}</small>
                </span>
              </div>
              <Link to="/admin/profile" className={styles.dropdownItem}>
                <i className="fas fa-user" aria-hidden="true" />
                {S.userMenu.myProfile}
              </Link>
              <button type="button" className={styles.dangerItem} onClick={handleLogout}>
                <i className="fas fa-right-from-bracket" aria-hidden="true" />
                {S.userMenu.logout}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default AdminTopBar;
