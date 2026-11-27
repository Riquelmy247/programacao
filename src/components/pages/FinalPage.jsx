import { show } from '../../data/content.js';
import { BookPage } from '../BookPage.jsx';
import styles from './pages.module.css';

const photo = `${import.meta.env.BASE_URL}foto.jpeg`;

export function FinalPage() {
  return (
    <BookPage title="Sol Dance Studio" folio="6">
      <figure className={styles.closing}>
        <img
          src={photo}
          alt="Elenco e equipe do Sol Dance Studio reunidos para A Festa dos Bichos"
          draggable="false"
        />
        <figcaption>“{show.closing}”</figcaption>
      </figure>
    </BookPage>
  );
}
