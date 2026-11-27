import styles from './PageNavigation.module.css';

export function PageNavigation({ index, total, orientation, closed, onFirst, onPrev, onNext, onLast }) {
  const single = orientation !== 'landscape' || index === 0 || index >= total - 1;
  const from = index + 1;
  const to = single ? from : Math.min(total, index + 2);
  const label = from === to ? String(from) : `${from}–${to}`;

  return (
    <nav className={styles.nav} aria-label="Navegação do programa">
      <button type="button" onClick={onFirst} disabled={index === 0 && !closed}>
        Capa
      </button>
      <button type="button" onClick={onPrev} disabled={index === 0 && !closed} aria-label="Página anterior">
        <Chevron direction="left" />
      </button>
      <p className={styles.count} aria-live="polite">
        <span>{label}</span>
        <small>/ {total}</small>
      </p>
      <button type="button" onClick={onNext} disabled={closed} aria-label={index >= total - 1 ? 'Fechar o livro' : 'Próxima página'}>
        <Chevron direction="right" />
      </button>
      <button type="button" onClick={onLast} disabled={closed}>
        Fim
      </button>
    </nav>
  );
}

function Chevron({ direction }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      {direction === 'left' ? (
        <path d="M14.5 5.5 8 12l6.5 6.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M9.5 5.5 16 12l-6.5 6.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}
