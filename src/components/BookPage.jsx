import styles from './BookPage.module.css';

export function BookPage({ title, folio, children, tone = 'default' }) {
  return (
    <article className={`${styles.sheet} ${styles[tone] || ''}`}>
      <header className={styles.header}>
        <h2>{title}</h2>
        <div className={styles.ornament} aria-hidden="true">
          <span />
          <svg viewBox="0 0 86 18" width="78" height="16">
            <path
              d="M6 13C16 4 26 4 34 9c6-7 16-9 26-4 6 3 12 3 20 0"
              fill="none"
              stroke="#a77d32"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <circle cx="43" cy="9" r="1.5" fill="#183d30" />
          </svg>
          <span />
        </div>
      </header>
      <div className={styles.body}>{children}</div>
      <p className={styles.folio}>{folio}</p>
    </article>
  );
}
