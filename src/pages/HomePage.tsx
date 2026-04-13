import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useReducedMotion } from 'framer-motion';
import styles from './HomePage.module.css';

const cards = [
  {
    to: '/projects',
    title: 'Projets',
    kicker: 'Espace chantier',
    desc: 'Zones, sites et avancement — la même base sous l’angle projet.',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=85',
  },
  {
    to: '/maintenance',
    title: 'Maintenance',
    kicker: 'Interventions',
    desc: 'Réparation, clôtures, peinture et plus — vue maintenance.',
    image:
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1600&q=85',
  },
];

export function HomePage() {
  const reduce = useReducedMotion();

  return (
    <div className={styles.homePageRoot}>
      <div className={styles.splitShell}>
        <div className={styles.splitRoot}>
      {cards.map((c, i) => (
        <motion.div
          key={c.to}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: reduce ? 0 : 0.06 * i,
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ flex: 1, display: 'flex', minHeight: 0 }}
        >
          <Link to={c.to} className={styles.splitPanel}>
            <div
              className={styles.splitBg}
              style={{ backgroundImage: `url(${c.image})` }}
              role="img"
              aria-label=""
            />
            <div className={styles.splitOverlay} aria-hidden />
            <div className={styles.splitContent}>
              <p className={styles.splitKicker}>{c.kicker}</p>
              {i === 0 ? (
                <h1 className={styles.splitTitle}>{c.title}</h1>
              ) : (
                <h2 className={styles.splitTitle}>{c.title}</h2>
              )}
              <p className={styles.splitDesc}>{c.desc}</p>
            </div>
          </Link>
        </motion.div>
      ))}
        </div>
      </div>
    </div>
  );
}
