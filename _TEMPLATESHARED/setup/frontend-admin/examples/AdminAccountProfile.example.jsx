import React from 'react';
import { STRINGS } from '@project/shared-core';
import Button from '../../shared/components/Button/Button';
import Card from '../../shared/components/Card/Card';
import EmptyState from '../../shared/components/EmptyState/EmptyState';
import Spinner from '../../shared/components/Spinner/Spinner';
import { useAdminAccountProfileController } from './useAdminAccountProfileController.example';
import styles from './AdminAccountProfile.module.css';

const AdminAccountProfile = () => {
  const T = STRINGS.admin.profile;
  const C = STRINGS.admin.common;
  const vm = useAdminAccountProfileController();

  if (vm.loading) return <Spinner text={C.loadingData} />;
  if (vm.error || !vm.profile) {
    return (
      <EmptyState
        icon="fa-user-shield"
        title={T.errorTitle}
        description={T.errorDescription}
        actionLabel={C.retry}
        onAction={vm.loadProfile}
      />
    );
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.avatar}>
          {vm.profile.avatarUrl ? <img src={vm.profile.avatarUrl} alt="" /> : <i className="fas fa-user-shield" />}
        </div>
        <div>
          <p className={styles.eyebrow}>{T.eyebrow}</p>
          <h1>{vm.profile.displayName}</h1>
          <p>{vm.profile.email}</p>
        </div>
      </header>

      <div className={styles.tabs}>
        {T.tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={vm.activeTab === tab.key ? styles.activeTab : styles.tab}
            onClick={() => vm.setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <Card className={styles.card}>
        {vm.activeTab === 'personal' && (
          <div className={styles.form}>
            <label>
              <span>{T.fields.displayName}</span>
              <input value={vm.formData.displayName ?? ''} onChange={(event) => vm.changeField('displayName', event.target.value)} />
            </label>
            <label>
              <span>{T.fields.phone}</span>
              <input value={vm.formData.phone ?? ''} onChange={(event) => vm.changeField('phone', event.target.value)} />
            </label>
          </div>
        )}
        {vm.activeTab === 'security' && (
          <div className={styles.summary}>
            <h2>{T.security.title}</h2>
            <p>{T.security.description}</p>
          </div>
        )}
        {vm.activeTab === 'preferences' && (
          <div className={styles.summary}>
            <h2>{T.preferences.title}</h2>
            <p>{T.preferences.description}</p>
          </div>
        )}
      </Card>

      <footer className={styles.footer}>
        <Button icon="fa-floppy-disk" loading={vm.saving} onClick={vm.saveProfile}>
          {C.save}
        </Button>
      </footer>
    </main>
  );
};

export default AdminAccountProfile;

