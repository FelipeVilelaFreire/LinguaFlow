'use client';

import { createEntityService, useEntityDetail } from '@project/shared-core/client';
import { webHttpClient } from '@/src/services/webHttpClient';
import BottomModal from '../ui/BottomModal.example';
import EmptyState from '../ui/EmptyState.example';
import LoadingState from '../ui/LoadingState.example';
import styles from './EntityDetailPage.module.css';

const service = createEntityService(webHttpClient);

type EntityDetailPageProps = {
  id: string;
};

export default function EntityDetailPage({ id }: EntityDetailPageProps) {
  const vm = useEntityDetail(service, id);

  if (vm.loading) return <LoadingState />;
  if (vm.error || !vm.entity) return <EmptyState tone="error" title={vm.error ?? vm.title} />;

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        {vm.entity.coverImageUrl && <img src={vm.entity.coverImageUrl} alt="" />}
        <div className={styles.heroText}>
          <span>{vm.labels.status[vm.entity.status]}</span>
          <h1>{vm.title}</h1>
          <p>{vm.entity.summary}</p>
        </div>
      </section>

      <div className={styles.content}>
        <article className={styles.main}>
          <section>
            <h2>{vm.sections[0].label}</h2>
            <p>{vm.entity.summary}</p>
          </section>
          <section>
            <h2>{vm.sections[1].label}</h2>
            <dl>
              <dt>{vm.labels.category}</dt>
              <dd>{vm.entity.categoryName}</dd>
              <dt>{vm.labels.location}</dt>
              <dd>{vm.entity.locationLabel}</dd>
            </dl>
          </section>
        </article>

        <aside className={styles.side}>
          <button type="button" onClick={vm.openInfo}>
            {vm.primaryActionLabel}
          </button>
        </aside>
      </div>

      <BottomModal
        title={vm.title}
        closeIcon={vm.labels.closeIcon}
        closeLabel={vm.labels.close}
        isOpen={vm.isInfoOpen}
        onClose={vm.closeInfo}
      >
        <p>{vm.entity.summary}</p>
      </BottomModal>
    </main>
  );
}
