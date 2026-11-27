import { presentations } from '../../data/content.js';
import { BookPage } from '../BookPage.jsx';
import styles from './pages.module.css';

export function PresentationsPage() {
  return (
    <BookPage title="Ordem das apresentações" folio="3" tone="program">
      <ol className={styles.program}>
        {presentations.map((name, index) => (
          <li key={name}>
            <span>{index + 1}.</span>
            <strong>{name}</strong>
          </li>
        ))}
      </ol>
    </BookPage>
  );
}
