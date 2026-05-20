import React from 'react';
import styles from './AdminTransitionScreen.module.css';

const AdminTransitionScreen = ({ transition }) => {
  if (!transition) return null;

  return (
    <main className={styles.page} aria-busy={transition.isBlocking}>
      <section className={styles.panel}>
        <span className={styles.spinner} />
        <h1>{transition.title}</h1>
        <p>{transition.description}</p>
        <small>{transition.destinationLabel}</small>
      </section>
    </main>
  );
};

export default AdminTransitionScreen;

