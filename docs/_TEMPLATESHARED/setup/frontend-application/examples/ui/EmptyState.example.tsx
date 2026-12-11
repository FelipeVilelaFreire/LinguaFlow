import styles from './EmptyState.module.css';

type EmptyStateProps = {
  title: string;
  description?: string;
  tone?: 'default' | 'error';
};

const EmptyState = ({ title, description, tone = 'default' }: EmptyStateProps) => (
  <section className={styles.empty} data-tone={tone}>
    <span className={styles.icon} />
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </section>
);

export default EmptyState;
