import styles from './Atmosphere.module.css';

const MOTES = Array.from({ length: 14 }, (_, index) => index);
const DROPS = Array.from({ length: 12 }, (_, index) => index);

export function Atmosphere() {
  return (
    <div className={styles.sky} aria-hidden="true">
      <div className={styles.sun} />
      <svg className={styles.rainbow} viewBox="0 0 800 360" preserveAspectRatio="xMidYMax meet">
        <defs>
          <linearGradient id="bow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ef6b7b" />
            <stop offset="0.2" stopColor="#f0a202" />
            <stop offset="0.4" stopColor="#e6d15a" />
            <stop offset="0.62" stopColor="#7dce6a" />
            <stop offset="0.8" stopColor="#5aa7e6" />
            <stop offset="1" stopColor="#8d78d8" />
          </linearGradient>
        </defs>
        <path d="M40 340C40 150 200 40 400 40s360 110 360 300" fill="none" stroke="url(#bow)" strokeWidth="18" strokeLinecap="round" opacity="0.55" />
        <path d="M78 340C78 176 214 78 400 78s322 98 322 262" fill="none" stroke="url(#bow)" strokeWidth="8" strokeLinecap="round" opacity="0.35" />
      </svg>
      <div className={`${styles.cloud} ${styles.cloudA}`} />
      <div className={`${styles.cloud} ${styles.cloudB}`} />
      <div className={styles.rain}>
        {DROPS.map((drop) => (
          <span key={drop} style={{ '--i': drop }} />
        ))}
      </div>
      <div className={styles.motes}>
        {MOTES.map((mote) => (
          <span key={mote} style={{ '--i': mote }} />
        ))}
      </div>
      <div className={styles.vignette} />
    </div>
  );
}
