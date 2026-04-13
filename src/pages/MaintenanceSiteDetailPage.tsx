import { Link, useParams } from 'react-router-dom';
import {
  getSiteById,
  MAINTENANCE_CATEGORY_LABELS,
  type MaintenanceCategoryId,
} from '../data/mockSites';
import { maintenanceDocumentsHref } from '../navigation/docLinks';
import { HERO_IMAGE_FALLBACK } from '../constants/heroFallback';

export function MaintenanceSiteDetailPage() {
  const { categoryId, siteId } = useParams<{
    categoryId: string;
    siteId: string;
  }>();
  const site = siteId ? getSiteById(siteId) : undefined;
  const cat = categoryId as MaintenanceCategoryId | undefined;

  if (
    !site ||
    !cat ||
    !MAINTENANCE_CATEGORY_LABELS[cat] ||
    site.maintenanceCategory !== cat
  ) {
    return (
      <div className="centeredShell">
        <div>
          <h1 className="page-title">Page introuvable</h1>
          <Link to="/maintenance" className="btn-secondary">
            Retour
          </Link>
        </div>
      </div>
    );
  }

  const catLabel = MAINTENANCE_CATEGORY_LABELS[cat];

  return (
    <div>
      <nav className="breadcrumb">
        <Link to="/home">Accueil</Link>
        <span>/</span>
        <Link to="/maintenance">Maintenance</Link>
        <span>/</span>
        <Link to={`/maintenance/${cat}`}>{catLabel}</Link>
        <span>/</span>
        <span>{site.name}</span>
      </nav>
      <h1 className="page-title">Maintenance — {site.name}</h1>
      <p className="page-sub">{site.maintenanceBlurb}</p>
      <img
        className="site-hero"
        src={site.heroImage}
        alt=""
        loading="lazy"
        onError={(e) => {
          const el = e.currentTarget;
          el.onerror = null;
          el.src = HERO_IMAGE_FALLBACK;
        }}
      />
      <div className="meta-grid">
        <div className="meta-item">
          <div className="meta-label">Catégorie</div>
          <div className="meta-value">{catLabel}</div>
        </div>
        <div className="meta-item">
          <div className="meta-label">Entreprise</div>
          <div className="meta-value">{site.contractorName}</div>
        </div>
        <div className="meta-item">
          <div className="meta-label">Début chantier</div>
          <div className="meta-value">
            {new Date(site.startDate).toLocaleDateString('fr-FR')}
          </div>
        </div>
      </div>
      <Link
        to={maintenanceDocumentsHref(site.id, cat)}
        className="btn-primary"
      >
        Documents du site
      </Link>
    </div>
  );
}
