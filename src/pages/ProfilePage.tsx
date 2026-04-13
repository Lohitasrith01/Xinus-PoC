import { useDemoUser, DEMO_ROLE_LABELS } from '../context/DemoUserContext';

export function ProfilePage() {
  const { displayName, email, role } = useDemoUser();

  return (
    <div>
      <h1 className="page-title">Profil</h1>
      <p className="page-sub">
        Informations du compte Microsoft connecté. Le rôle affiché est simulé
        pour la démo jusqu’à branchement sur votre annuaire.
      </p>
      <div className="meta-grid" style={{ maxWidth: 480 }}>
        <div className="meta-item">
          <div className="meta-label">Nom</div>
          <div className="meta-value">{displayName || '—'}</div>
        </div>
        <div className="meta-item">
          <div className="meta-label">Courriel</div>
          <div className="meta-value">{email || '—'}</div>
        </div>
        <div className="meta-item">
          <div className="meta-label">Rôle (démo)</div>
          <div className="meta-value">{DEMO_ROLE_LABELS[role]}</div>
        </div>
      </div>
    </div>
  );
}
