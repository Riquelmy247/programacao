import styles from './TopBar.module.css';

const logo = `${import.meta.env.BASE_URL}LOGO LETRAS BRANCA.png`;

export function TopBar() {
  return (
    <header className={styles.bar}>
      <img className={styles.logo} src={logo} alt="Sol Dance Studio" />
      <p className={styles.brand}>
        <span>A Festa dos Bichos</span>
        <small>Da Chuva ao Arco-Íris</small>
      </p>
    </header>
  );
}
