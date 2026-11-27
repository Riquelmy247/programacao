import { show } from '../data/content.js';
import styles from './BookCover.module.css';

export function BookCover() {
  return (
    <div className={styles.cover}>
      <img
        src={`${import.meta.env.BASE_URL}capa.jpg`}
        alt="Capa do espetáculo A Festa dos Bichos: Da Chuva ao Arco-Íris, Sol Dance Studio"
        draggable="false"
      />
      <div className={styles.srOnly}>
        <h1>{show.title}</h1>
        <p>{show.subtitle}</p>
        <p>{show.studio}</p>
        <p>Data: {show.date}</p>
        <p>Horário: {show.time}</p>
        <p>Local: {show.address}</p>
        <p>{show.place}</p>
      </div>
    </div>
  );
}
