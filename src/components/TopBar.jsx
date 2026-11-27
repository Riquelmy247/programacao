import styles from './TopBar.module.css';

export function TopBar() {
  return (
    <header className={styles.bar}>
      <p className={styles.brand}>
        <span>A Festa dos Bichos</span>
        <small>Da Chuva ao Arco-Íris</small>
      </p>
    </header>
  );
}
