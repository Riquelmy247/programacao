import { team } from '../../data/content.js';
import { BookPage } from '../BookPage.jsx';
import styles from './pages.module.css';

export function TeamPage() {
  return (
    <BookPage title="Realização e equipe" folio="5" tone="program">
      <dl className={styles.team}>
        {team.map((entry) => {
          const names = Array.isArray(entry.names) ? entry.names : [entry.names];
          return (
            <div key={entry.role}>
              <dt>{entry.role}</dt>
              {names.map((name) => (
                <dd key={name} className={entry.dense ? styles.dense : undefined}>
                  {name}
                </dd>
              ))}
            </div>
          );
        })}
      </dl>
    </BookPage>
  );
}
