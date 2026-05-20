'use client';

import { createProfileService, useProfileScreen } from '@project/shared-core/client';
import { webHttpClient } from '@/src/services/webHttpClient';
import EmptyState from '../ui/EmptyState.example';
import LoadingState from '../ui/LoadingState.example';
import styles from './ProfilePage.module.css';

const profileService = createProfileService(webHttpClient);

type ProfilePageProps = {
  onEditProfile: () => void;
};

const ProfilePage = ({ onEditProfile }: ProfilePageProps) => {
  const vm = useProfileScreen(profileService);

  if (vm.loading) return <LoadingState />;
  if (vm.error || !vm.profile) return <EmptyState tone="error" title={vm.error ?? vm.title} />;

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.avatar}>
          {vm.profile.avatarUrl ? <img src={vm.profile.avatarUrl} alt="" /> : <span>{vm.profile.displayName.slice(0, 1)}</span>}
        </div>
        <div className={styles.identity}>
          <p>{vm.title}</p>
          <h1>{vm.profile.displayName}</h1>
          <span>{vm.profile.email}</span>
        </div>
        <button type="button" onClick={onEditProfile}>{vm.editLabel}</button>
      </header>

      <section className={styles.grid}>
        <article className={styles.card}>
          <h2>{vm.sections.account}</h2>
          <p>{vm.profile.bio}</p>
          <span>{vm.visibilityLabel}</span>
        </article>

        <article className={styles.card}>
          <h2>{vm.sections.modes}</h2>
          <div className={styles.chips}>
            {vm.profile.modes.map((mode) => (
              <span key={mode}>{vm.modeLabels[mode]}</span>
            ))}
          </div>
        </article>

        <article className={styles.card}>
          <h2>{vm.sections.stats}</h2>
          <dl className={styles.stats}>
            {vm.profile.stats.map((item) => (
              <div key={item.key}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </article>

        <article className={styles.card}>
          <h2>{vm.sections.links}</h2>
          <div className={styles.links}>
            {vm.profile.links.map((link) => (
              <a key={link.key} href={link.href}>{link.label}</a>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
};

export default ProfilePage;

