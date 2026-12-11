import Link from 'next/link';
import type { Entity, EntityStatus } from '@project/shared-core/server';
import styles from './EntityCard.module.css';

type EntityCardProps = {
  entity: Entity;
  href: string;
  labels: {
    category: string;
    location: string;
    status: Record<EntityStatus, string>;
  };
};

const EntityCard = ({ entity, href, labels }: EntityCardProps) => (
  <Link href={href} className={styles.card}>
    <div className={styles.media}>
      {entity.coverImageUrl ? (
        <img src={entity.coverImageUrl} alt="" />
      ) : (
        <span>{entity.displayName.slice(0, 1).toUpperCase()}</span>
      )}
    </div>
    <div className={styles.body}>
      <div className={styles.heading}>
        <h2>{entity.displayName}</h2>
        <span data-status={entity.status}>{labels.status[entity.status]}</span>
      </div>
      <p>{entity.summary}</p>
      <dl className={styles.meta}>
        {entity.categoryName && (
          <>
            <dt>{labels.category}</dt>
            <dd>{entity.categoryName}</dd>
          </>
        )}
        {entity.locationLabel && (
          <>
            <dt>{labels.location}</dt>
            <dd>{entity.locationLabel}</dd>
          </>
        )}
      </dl>
    </div>
  </Link>
);

export default EntityCard;
