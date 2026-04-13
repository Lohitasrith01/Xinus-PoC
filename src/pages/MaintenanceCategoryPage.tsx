import { Link, useParams } from 'react-router-dom';
import {
  MAINTENANCE_CATEGORY_LABELS,
  sitesForMaintenanceCategory,
  type MaintenanceCategoryId,
} from '../data/mockSites';
import { HERO_IMAGE_FALLBACK } from '../constants/heroFallback';
import gridStyles from './ProjectsPage.module.css';

function isMaintenanceCategory(id: string): id is MaintenanceCategoryId {
  return (
    id === 'repairing' || id === 'fencing' || id === 'painting'
  );
}

export function MaintenanceCategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const cat =
    categoryId && isMaintenanceCategory(categoryId) ? categoryId : undefined;

  if (!cat) {
    return (
      <div className="centeredShell">
        <div>
          <h1 className="page-title">Catégorie introuvable</h1>
          <Link to="/maintenance" className="btn-secondary">
            Retour
          </Link>
        </div>
      </div>
    );
  }

  const sites = sitesForMaintenanceCategory(cat);
  const title = MAINTENANCE_CATEGORY_LABELS[cat];

  return (
    <div>
      <nav className="breadcrumb">
        <Link to="/home">Accueil</Link>
        <span>/</span>
        <Link to="/maintenance">Maintenance</Link>
        <span>/</span>
        <span>{title}</span>
      </nav>
      <h1 className="page-title">{title}</h1>
      <p className="page-sub">
        Sites associés à cette famille d’interventions. Cliquez pour la vue
        maintenance et les documents.
      </p>
      <div className={gridStyles.projectsGrid}>
        {sites.map((s) => (
          <Link
            key={s.id}
            to={`/maintenance/${cat}/${s.id}`}
            className="card-link"
          >
            <article className="card">
              <div className={'card-img-wrap ' + gridStyles.heroWrap}>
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
                <p className="card-meta">{s.contractorName}</p>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}
