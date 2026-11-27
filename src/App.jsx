import { useEffect, useRef, useState } from 'react';
import { Atmosphere } from './components/Atmosphere.jsx';
import { Book } from './components/Book.jsx';
import { PageNavigation } from './components/PageNavigation.jsx';
import { TopBar } from './components/TopBar.jsx';
import { pageNames } from './data/content.js';
import { useBookSize } from './hooks/useBookSize.js';

function describe(page) {
  if (page.closed) return 'Livro fechado.';
  const { index, orientation, total } = page;
  const name = pageNames[index] || 'Página';
  if (orientation === 'landscape' && index > 0 && index < total - 1) {
    const nextName = pageNames[index + 1] || '';
    return `Páginas ${index + 1} e ${Math.min(total, index + 2)} de ${total}. ${name} e ${nextName}.`;
  }
  return `Página ${index + 1} de ${total}. ${name}.`;
}

export default function App() {
  const size = useBookSize();
  const bookRef = useRef(null);
  const [opened, setOpened] = useState(false);
  const [page, setPage] = useState({
    index: 0,
    orientation: size.portrait ? 'portrait' : 'landscape',
    total: 6,
    closed: false,
  });

  useEffect(() => {
    const onKey = (event) => {
      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || event.target?.isContentEditable) return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown' || event.key === 'PageDown') {
        event.preventDefault();
        bookRef.current?.next();
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault();
        bookRef.current?.prev();
      } else if (event.key === 'Home') {
        event.preventDefault();
        bookRef.current?.first();
      } else if (event.key === 'End') {
        event.preventDefault();
        bookRef.current?.last();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const seen = page.orientation === 'landscape' && page.index > 0 && page.index < page.total - 1
    ? Math.min(page.total, page.index + 2)
    : page.index + 1;
  const progress = page.closed ? 100 : (seen / page.total) * 100;

  return (
    <div className="app">
      <Atmosphere />
      <TopBar />

      <main className="reader">
        <Book
          ref={bookRef}
          size={size}
          onChange={setPage}
          onInteract={() => setOpened(true)}
        />

        <div className="reader-foot">
          {opened ? (
            <PageNavigation
              index={page.index}
              total={page.total}
              orientation={page.orientation}
              closed={page.closed}
              onFirst={() => bookRef.current?.first()}
              onPrev={() => bookRef.current?.prev()}
              onNext={() => bookRef.current?.next()}
              onLast={() => bookRef.current?.last()}
            />
          ) : (
            <div className="intro">
              <button type="button" className="intro-open" onClick={() => bookRef.current?.next()}>
                Abrir a Programação
              </button>
              <p>Folheie para descobrir a história</p>
            </div>
          )}
        </div>
      </main>

      <div className="progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>
      <p className="sr-only" aria-live="polite">{describe(page)}</p>
    </div>
  );
}
