import React from 'react';
import { STRINGS } from '@project/shared-core';
import Card from '../../shared/components/Card/Card';
import EmptyState from '../../shared/components/EmptyState/EmptyState';
import Spinner from '../../shared/components/Spinner/Spinner';
import { useAdminDashboardController } from './useAdminDashboardController.example';
import styles from './AdminDashboard.module.css';

const T = STRINGS.admin.dashboard;
const C = STRINGS.admin.common;

const AdminDashboard = () => {
  const vm = useAdminDashboardController();

  if (vm.loading) return <Spinner text={C.loadingData} />;

  if (vm.error) {
    return (
      <EmptyState
        icon="fa-triangle-exclamation"
        title={T.errorTitle}
        description={T.errorDescription}
        actionLabel={C.retry}
        onAction={vm.retry}
      />
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>{T.eyebrow}</p>
          <h1>{T.title}</h1>
          <p>{T.subtitle}</p>
        </div>
      </header>

      <section className={styles.metricsGrid} aria-label={T.metricsAriaLabel}>
        {vm.metrics.map((metric) => (
          <Card key={metric.key} className={styles.metricCard}>
            <span className={styles.metricIcon}>
              <i className={`fas ${metric.icon}`} aria-hidden="true" />
            </span>
            <span>
              <small>{metric.label}</small>
              <strong>{metric.value}</strong>
              <em>{metric.deltaLabel}</em>
            </span>
          </Card>
        ))}
      </section>

      <div className={styles.columns}>
        <Card className={styles.panel}>
          <header className={styles.panelHeader}>
            <h2>{T.queues.title}</h2>
            <span>{T.queues.count(vm.queues.length)}</span>
          </header>
          <div className={styles.queueList}>
            {vm.queues.map((item) => (
              <button key={item.key} type="button" className={styles.queueItem}>
                <i className={`fas ${item.icon}`} aria-hidden="true" />
                <span>
                  <strong>{item.label}</strong>
                  <small>{item.description}</small>
                </span>
                <b>{item.count}</b>
              </button>
            ))}
          </div>
        </Card>

        <Card className={styles.panel}>
          <header className={styles.panelHeader}>
            <h2>{T.activity.title}</h2>
          </header>
          <ol className={styles.activityList}>
            {vm.activity.map((event) => (
              <li key={event.id}>
                <i className={`fas ${event.icon}`} aria-hidden="true" />
                <span>
                  <strong>{event.title}</strong>
                  <small>{event.timestampLabel}</small>
                </span>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
