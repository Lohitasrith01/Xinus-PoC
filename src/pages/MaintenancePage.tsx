import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MAINTENANCE_CATEGORY_LABELS,
  type MaintenanceCategoryId,
} from '../data/mockSites';
import gridStyles from './ProjectsPage.module.css';

const categories = Object.entries(MAINTENANCE_CATEGORY_LABELS) as [
  MaintenanceCategoryId,
  string,
][];

export function MaintenancePage() {
  return (
    <div>
      <h1 className="page-title">Maintenance</h1>
      <p className="page-sub">
        Regroupement par type d’intervention. Les sites sont les mêmes que dans
        Projets ; seule l’organisation change pour la démo.
      </p>
      <div className={gridStyles.projectsGrid}>
        {categories.map(([id, label], i) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 * i, duration: 0.4 }}
          >
            <Link to={`/maintenance/${id}`} className="card-link">
              <article className="card">
                <div className={'card-img-wrap ' + gridStyles.heroWrap}>
                  <img
                    className="card-img"
                    src={
                      id === 'repairing'
                        ? 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80'
                        : id === 'fencing'
                          ? 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'
                          : 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&q=80'
                    }
                    alt=""
                    loading="lazy"
                  />
                </div>
                <div className="card-body">
                  <h2 className="card-title">{label}</h2>
                  <p className="card-meta">Voir les chantiers concernés</p>
                </div>
              </article>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
