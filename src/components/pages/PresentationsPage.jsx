import { presentations } from '../../data/content.js';
import { BookPage } from '../BookPage.jsx';
import styles from './pages.module.css';

export function PresentationsPage() {
  return (
    <BookPage title="Ordem das apresentações" folio="3" tone="program">
      <div className={styles.program}>
        {[presentations.slice(0, 12), presentations.slice(12)].map((column, columnIndex) => (
          <ol key={column[0]}>
            {column.map((name, index) => (
              <li key={name}>
                <span>{columnIndex * 12 + index + 1}.</span>
                <strong>{name}</strong>
              </li>
            ))}
          </ol>
        ))}
      </div>
    </BookPage>
  );
}
