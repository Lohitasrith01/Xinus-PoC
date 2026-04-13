import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MOCK_PROJECT_TABS,
  sitesForProjectTab,
} from '../data/mockSites';
import { HERO_IMAGE_FALLBACK } from '../constants/heroFallback';
import styles from './ProjectsPage.module.css';

export function ProjectsPage() {
  const [tab, setTab] = useState(MOCK_PROJECT_TABS[0]?.id ?? 'north');
  const sites = sitesForProjectTab(tab);

  return (
    <div>
      <h1 className="page-title">Projets</h1>
      <p className="page-sub">
        Explorez les chantiers par zone.
      </p>
      <div className="tabs" role="tablist">
        {MOCK_PROJECT_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={tab === t.id ? 'tab tabActive' : 'tab'}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.28 }}
          className={styles.projectsGrid}
        >
          {sites.map((s) => (
            <Link key={s.id} to={`/projects/${s.id}`} className="card-link">
              <article className="card">
                <div className={'card-img-wrap ' + styles.heroWrap}>
                  <img
                    className="card-img"
                    src={s.heroImage}
                    alt=""
                    loading="lazy"
                    onError={(e) => {
                      const el = e.currentTarget;
                      el.onerror = null;
                      el.src = HERO_IMAGE_FALLBACK;
                    }}
                  />
                </div>
                <div className="card-body">
                  <h2 className="card-title">{s.name}</h2>
                  <p className="card-meta">{s.projectTabLabel}</p>
                </div>
              </article>
            </Link>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
