import { motion } from 'framer-motion';

const MOCK = [
  { id: '1', title: 'Réunion sécurité — Chantier Alpha', when: 'Demain 09:00' },
  { id: '2', title: 'Rapport maintenance hebdomadaire disponible', when: 'Hier' },
  { id: '3', title: 'Nouveau document : planning Delta', when: 'Cette semaine' },
];

export function NotificationsPage() {
  return (
    <div>
      <h1 className="page-title">Notifications</h1>
      <p className="page-sub">
        Espace réservé pour les alertes et rappels. Données de démonstration.
      </p>
      <ul style={{ listStyle: 'none', maxWidth: 560 }}>
        {MOCK.map((n, i) => (
          <motion.li
            key={n.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * i }}
            style={{
              padding: '16px 18px',
              background: 'var(--white)',
              border: '1px solid var(--grey)',
              borderRadius: 4,
              marginBottom: 10,
            }}
          >
            <div style={{ fontWeight: 600 }}>{n.title}</div>
            <div className="card-meta" style={{ marginTop: 4 }}>
              {n.when}
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
