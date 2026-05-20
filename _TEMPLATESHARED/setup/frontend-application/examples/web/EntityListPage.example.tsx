'use client';

import { createEntityService, entityRoutes, useEntityList } from '@project/shared-core/client';
import { webHttpClient } from '@/src/services/webHttpClient';
import EntityCard from './EntityCard.example';
import EmptyState from '../ui/EmptyState.example';
import LoadingState from '../ui/LoadingState.example';
import styles from './EntityListPage.module.css';

const service = createEntityService(webHttpClient);

export default function EntityListPage() {
  const vm = useEntityList(service);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1>{vm.title}</h1>
          <p>{vm.subtitle}</p>
        </div>
        <label className={styles.search}>
          <span className={styles.srOnly}>{vm.searchPlaceholder}</span>
          <input
            value={vm.search}
            onChange={(event) => vm.setSearch(event.target.value)}
            placeholder={vm.searchPlaceholder}
          />
        </label>
      </header>

      {vm.loading ? (
        <LoadingState />
      ) : vm.error ? (
        <EmptyState tone="error" title={vm.error} />
      ) : vm.entities.length === 0 ? (
        <EmptyState title={vm.emptyTitle} description={vm.emptyDescription} />
      ) : (
        <section className={styles.grid}>
          {vm.entities.map((entity) => (
            <EntityCard
              key={entity.id}
              entity={entity}
              href={entityRoutes.detail(entity.id)}
              labels={vm.cardLabels}
            />
          ))}
        </section>
      )}
    </main>
  );
}
