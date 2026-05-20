import React from 'react';
import { STRINGS } from '@project/shared-core';
import styles from './AdminTabsView.module.css';

const AdminTabsView = ({
  tabs,
  data,
  formData,
  isEditing,
  onChange,
  activeTab,
  onTabChange,
  onRefresh,
}) => {
  const C = STRINGS.admin.common;
  const currentTab = tabs[activeTab];

  if (!currentTab) {
    return <p className={styles.empty}>{C.noTabContent}</p>;
  }

  return (
    <div className={styles.tabsView}>
      <div className={styles.tabList} role="tablist">
        {tabs.map((tab, index) => {
          const selected = index === activeTab;
          const badge = typeof tab.badge === 'function' ? tab.badge(data) : tab.badge;

          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`${styles.tab} ${selected ? styles.active : ''}`}
              onClick={() => onTabChange(index)}
            >
              {tab.icon && <i className={`fas ${tab.icon}`} aria-hidden="true" />}
              <span>{tab.label}</span>
              {badge?.text && <span className={styles.badge}>{badge.text}</span>}
            </button>
          );
        })}
      </div>

      <section className={styles.panel} role="tabpanel">
        {currentTab.render
          ? currentTab.render(data, formData, isEditing, {}, onChange, onRefresh)
          : <p className={styles.empty}>{C.noTabContent}</p>}
      </section>
    </div>
  );
};

export default AdminTabsView;
