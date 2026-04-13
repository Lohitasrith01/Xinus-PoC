import { Link, useParams } from 'react-router-dom';
import { getSiteById } from '../data/mockSites';
import { projectDocumentsHref } from '../navigation/docLinks';
import { HERO_IMAGE_FALLBACK } from '../constants/heroFallback';

export function ProjectSiteDetailPage() {
  const { siteId } = useParams<{ siteId: string }>();
  const site = siteId ? getSiteById(siteId) : undefined;

  if (!site) {
    return (
      <div className="centeredShell">
        <div>
          <h1 className="page-title">Site introuvable</h1>
          <Link to="/projects" className="btn-secondary">
            Retour aux projets
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <nav className="breadcrumb">
        <Link to="/home">Accueil</Link>
        <span>/</span>
        <Link to="/projects">Projets</Link>
        <span>/</span>
        <span>{site.name}</span>
      </nav>
      <h1 className="page-title">Projet — {site.name}</h1>
      <p className="page-sub">{site.projectBlurb}</p>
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
          <div className="meta-label">Zone</div>
          <div className="meta-value">{site.projectTabLabel}</div>
        </div>
        <div className="meta-item">
          <div className="meta-label">Entreprise</div>
          <div className="meta-value">{site.contractorName}</div>
        </div>
        <div className="meta-item">
          <div className="meta-label">Début</div>
          <div className="meta-value">
            {new Date(site.startDate).toLocaleDateString('fr-FR')}
          </div>
        </div>
      </div>
      <Link to={projectDocumentsHref(site.id)} className="btn-primary">
        Ouvrir les documents
      </Link>
    </div>
  );
}
