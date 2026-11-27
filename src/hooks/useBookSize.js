import { useEffect, useState } from 'react';

const RATIO = 842 / 595;

function measure() {
  const viewport = window.visualViewport;
  const vw = viewport?.width || window.innerWidth;
  const vh = viewport?.height || window.innerHeight;
  const portrait = vw < 920;
  const top = 78;
  const bottom = portrait ? 132 : 118;
  const side = portrait ? 36 : 80;
  const maxH = Math.max(320, vh - top - bottom);
  const maxSpread = Math.max(260, vw - side);
  const maxPageW = portrait ? Math.min(maxSpread, 520) : Math.min(maxSpread / 2, 500);

  let width = maxPageW;
  let height = portrait ? maxH : width * RATIO;
  if (!portrait && height > maxH) {
    height = maxH;
    width = height / RATIO;
  }

  width = Math.max(220, Math.round(width));
  height = Math.max(360, Math.round(height));

  return { width, height, portrait };
}

export function useBookSize() {
  const [size, setSize] = useState(measure);

  useEffect(() => {
    let frame = 0;
    const apply = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = measure();
        setSize((prev) => {
          if (
            prev.portrait === next.portrait &&
            Math.abs(prev.width - next.width) < 8 &&
            Math.abs(prev.height - next.height) < 8
          ) {
            return prev;
          }
          return next;
        });
      });
    };

    apply();
    window.addEventListener('resize', apply);
    window.visualViewport?.addEventListener('resize', apply);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', apply);
      window.visualViewport?.removeEventListener('resize', apply);
    };
  }, []);

  return size;
}
