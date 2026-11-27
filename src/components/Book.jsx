import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { PageFlip } from 'page-flip/dist/js/page-flip.module.js';
import { BookCover } from './BookCover.jsx';
import { SynopsisPage } from './pages/SynopsisPage.jsx';
import { PresentationsPage } from './pages/PresentationsPage.jsx';
import { AcknowledgmentsPage } from './pages/AcknowledgmentsPage.jsx';
import { TeamPage } from './pages/TeamPage.jsx';
import { FinalPage } from './pages/FinalPage.jsx';
import styles from './Book.module.css';

function step(direction, index, total, orientation) {
  if (direction === 'first') return 0;
  if (direction === 'last') return Math.max(0, total - 1);
  if (orientation === 'portrait') {
    return direction === 'next' ? Math.min(total - 1, index + 1) : Math.max(0, index - 1);
  }
  if (direction === 'next') {
    if (index >= total - 1) return index;
    if (index === 0) return 1;
    const next = index + 2;
    return next >= total - 1 ? total - 1 : next;
  }
  if (index <= 0) return 0;
  if (index === 1) return 0;
  return Math.max(1, index - 2);
}

export const Book = forwardRef(function Book({ size, onChange, onInteract }, ref) {
  const frameRef = useRef(null);
  const sourceRef = useRef(null);
  const flipRef = useRef(null);
  const pageRef = useRef(0);
  const lockRef = useRef(false);
  const onChangeRef = useRef(onChange);
  const onInteractRef = useRef(onInteract);
  const [view, setView] = useState({
    index: 0,
    orientation: size.portrait ? 'portrait' : 'landscape',
    total: 6,
    closed: false,
  });
  const closedRef = useRef(false);
  const closeAfterRef = useRef(false);
  const [ready, setReady] = useState(false);
  const [motion, setMotion] = useState(false);

  onChangeRef.current = onChange;
  onInteractRef.current = onInteract;
  pageRef.current = view.index;

  useEffect(() => {
    const frame = frameRef.current;
    const source = sourceRef.current;
    if (!frame || !source) return undefined;

    let disposed = false;
    setReady(false);
    setMotion(false);
    lockRef.current = false;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const flipMs = reduced ? 260 : 900;
    const mount = document.createElement('div');
    mount.className = 'book-mount';
    frame.insertBefore(mount, frame.firstChild);

    const publish = (index, orientation, total, closed = closedRef.current) => {
      closedRef.current = closed;
      const next = {
        index,
        orientation,
        total,
        closed,
      };
      setView(next);
      onChangeRef.current?.(next);
    };

    const flip = new PageFlip(mount, {
      width: size.width,
      height: size.height,
      size: 'fixed',
      autoSize: false,
      usePortrait: true,
      showCover: true,
      drawShadow: true,
      maxShadowOpacity: 0.5,
      flippingTime: flipMs,
      mobileScrollSupport: true,
      swipeDistance: 24,
      clickEventForward: false,
      useMouseEvents: true,
      disableFlipByClick: false,
      showPageCorners: !reduced && !size.portrait,
      startPage: pageRef.current,
      minWidth: 180,
      maxWidth: 1400,
      minHeight: 260,
      maxHeight: 1800,
      startZIndex: 2,
    });

    mount.style.width = '100%';
    mount.style.height = '100%';

    const clones = Array.from(source.children).map((node) => node.cloneNode(true));
    flip.loadFromHTML(clones);

    const wrapper = mount.querySelector('.stf__wrapper');
    const block = mount.querySelector('.stf__block');
    if (wrapper) {
      wrapper.style.width = '100%';
      wrapper.style.height = '100%';
      wrapper.style.paddingBottom = '0px';
    }
    if (block) {
      block.style.width = '100%';
      block.style.height = '100%';
    }

    flipRef.current = flip;

    const release = window.setTimeout(() => {
      lockRef.current = false;
    }, flipMs + 120);

    flip.on('init', (event) => {
      if (disposed) return;
      publish(event.data.page, event.data.mode, flip.getPageCount());
      setReady(true);
      window.setTimeout(() => setMotion(true), 60);
    });

    flip.on('flip', (event) => {
      if (disposed) return;
      const index = event.data;
      const shouldClose = closeAfterRef.current && index >= flip.getPageCount() - 1;
      closeAfterRef.current = false;
      publish(index, flip.getOrientation(), flip.getPageCount(), shouldClose);
      lockRef.current = false;
      if (index > 0) onInteractRef.current?.();
    });

    flip.on('changeOrientation', (event) => {
      if (disposed) return;
      publish(flip.getCurrentPageIndex(), event.data, flip.getPageCount());
    });

    return () => {
      disposed = true;
      window.clearTimeout(release);
      flipRef.current = null;
      try {
        flip.destroy();
      } catch {
        mount.remove();
      }
    };
  }, [size.width, size.height, size.portrait]);

  const report = (index, orientation, total, closed) => {
    closedRef.current = closed;
    const next = { index, orientation, total, closed };
    setView(next);
    onChangeRef.current?.(next);
  };

  const go = (direction) => {
    const flip = flipRef.current;
    if (!flip || lockRef.current) return;
    const total = flip.getPageCount();
    const index = flip.getCurrentPageIndex();
    const orientation = flip.getOrientation();

    if (closedRef.current) {
      if (direction === 'next' || direction === 'last') return;
      report(index, orientation, total, false);
      if (direction === 'prev') return;
    }

    if ((direction === 'next' || direction === 'last') && index >= total - 1) {
      report(index, orientation, total, true);
      onInteractRef.current?.();
      return;
    }

    const target = step(direction, index, total, orientation);
    if (target === index) return;
    if (direction === 'last') closeAfterRef.current = true;

    lockRef.current = true;
    onInteractRef.current?.();
    setView((current) => ({ ...current, index: target, orientation, total, closed: false }));
    window.setTimeout(() => {
      lockRef.current = false;
    }, 1100);

    if (direction === 'next') flip.flipNext('bottom');
    else if (direction === 'prev') flip.flipPrev('bottom');
    else flip.flip(target, 'bottom');
  };

  useImperativeHandle(ref, () => ({
    next() { go('next'); },
    prev() { go('prev'); },
    first() { go('first'); },
    last() { go('last'); },
  }));

  const frameWidth = size.portrait ? size.width : size.width * 2;
  const single = view.orientation === 'landscape' && (view.index === 0 || view.index >= view.total - 1);
  const shift = !size.portrait && view.orientation === 'landscape'
    ? view.index === 0
      ? -size.width / 2
      : view.index >= view.total - 1
        ? size.width / 2
        : 0
    : 0;

  const canPrev = view.closed || view.index > 0;
  const canNext = !view.closed;

  return (
    <div className={styles.stage}>
      <div
        className={`${styles.shift} ${motion ? styles.motion : ''} ${view.closed ? styles.concealed : ''}`}
        style={{ transform: `translateX(${shift}px)` }}
      >
        <div
          className={styles.shadow}
          aria-hidden="true"
          style={single ? {
            width: size.width,
            left: view.index === 0 ? '50%' : 0,
          } : undefined}
        />
        <div
          ref={frameRef}
          className={`${styles.frame} ${ready ? styles.ready : ''}`}
          style={{ width: frameWidth, height: size.height }}
        />
        <button
          type="button"
          className={`${styles.hotspot} ${styles.hotspotPrev}`}
          aria-label="Página anterior"
          tabIndex={-1}
          disabled={!canPrev}
          onClick={() => go('prev')}
        />
        <button
          type="button"
          className={`${styles.hotspot} ${styles.hotspotNext}`}
          aria-label="Próxima página"
          tabIndex={-1}
          disabled={!canNext}
          onClick={() => go('next')}
        />
      </div>

      {view.closed && (
        <div className={styles.closedSlot} style={{ width: size.width, height: size.height }}>
          <div className={styles.shadow} aria-hidden="true" />
          <div className={styles.closedDoor}>
            <BookCover />
          </div>
          <button
            type="button"
            className={`${styles.hotspot} ${styles.hotspotPrev}`}
            aria-label="Voltar à última página"
            tabIndex={-1}
            onClick={() => go('prev')}
          />
        </div>
      )}

      <div ref={sourceRef} className={styles.source} aria-hidden="true">
        <div className={`${styles.page} ${styles.hard}`} data-density="hard">
          <BookCover />
        </div>
        <div className={styles.page} data-density="soft">
          <SynopsisPage />
        </div>
        <div className={styles.page} data-density="soft">
          <PresentationsPage />
        </div>
        <div className={styles.page} data-density="soft">
          <AcknowledgmentsPage />
        </div>
        <div className={styles.page} data-density="soft">
          <TeamPage />
        </div>
        <div className={`${styles.page} ${styles.hard} ${styles.paper}`} data-density="hard">
          <FinalPage />
        </div>
      </div>
    </div>
  );
});
