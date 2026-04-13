/** Demo roles for RBAC simulation (replace with real IdP claims later). */
export type DemoRole =
  | 'viewer'
  | 'project_manager'
  | 'maintenance_lead'
  | 'admin';

export type MaintenanceCategoryId = 'repairing' | 'fencing' | 'painting';

export type MockSite = {
  id: string;
  name: string;
  /** Tab group under Projects (e.g. zone). */
  projectTabId: string;
  projectTabLabel: string;
  heroImage: string;
  projectBlurb: string;
  maintenanceCategory: MaintenanceCategoryId;
  maintenanceBlurb: string;
  contractorName: string;
  startDate: string;
  /** When set, Documents page loads this OneDrive folder via Graph. */
  graphFolderId?: string;
  allowedRoles: DemoRole[];
};

export const MAINTENANCE_CATEGORY_LABELS: Record<MaintenanceCategoryId, string> = {
  repairing: 'Réparation',
  fencing: 'Clôtures',
  painting: 'Peinture',
};

/** Canonical site list — same entities in Projects and Maintenance. */
export const MOCK_SITES: MockSite[] = [
  {
    id: 'site-alpha',
    name: 'Chantier Alpha — Tour nord',
    projectTabId: 'north',
    projectTabLabel: 'Zone nord',
    heroImage:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
    projectBlurb:
      'Construction neuve — structure béton, livraison T3. Coordination sous-traitants et planning intégré.',
    maintenanceCategory: 'repairing',
    maintenanceBlurb:
      'Suivi des interventions structurelles et reprises de finition pour la zone nord.',
    contractorName: 'Bâtiments Dubois SARL',
    startDate: '2025-09-01',
    allowedRoles: ['admin', 'project_manager', 'viewer', 'maintenance_lead'],
  },
  {
    id: 'site-beta',
    name: 'Chantier Beta — Logements sociaux',
    projectTabId: 'north',
    projectTabLabel: 'Zone nord',
    heroImage:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
    projectBlurb:
      'Ensemble résidentiel — gros oeuvre terminé, lots techniques en cours.',
    maintenanceCategory: 'fencing',
    maintenanceBlurb:
      'Installation et entretien des clôtures périmétriques et portails.',
    contractorName: 'EuroClôture',
    startDate: '2025-11-15',
    allowedRoles: ['admin', 'project_manager', 'maintenance_lead'],
  },
  {
    id: 'site-gamma',
    name: 'Chantier Gamma — Bureaux rénovation',
    projectTabId: 'south',
    projectTabLabel: 'Zone sud',
    heroImage:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
    projectBlurb:
      'Rénovation lourde — désamiantage validé, reprise des façades et CVC.',
    maintenanceCategory: 'painting',
    maintenanceBlurb:
      'Cycles peinture intérieure / extérieure et marquage sécurité.',
    contractorName: 'Peintures Martin',
    startDate: '2026-01-10',
    allowedRoles: ['admin', 'maintenance_lead', 'viewer'],
  },
  {
    id: 'site-delta',
    name: 'Chantier Delta — Extension entrepôt',
    projectTabId: 'south',
    projectTabLabel: 'Zone sud',
    heroImage:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
    projectBlurb:
      'Extension métallique 2400 m² — phasage sans arrêt d’activité client.',
    maintenanceCategory: 'repairing',
    maintenanceBlurb:
      'Maintenance préventive toiture et bardage après livraison.',
    contractorName: 'SteelBuild Coop',
    startDate: '2025-07-22',
    allowedRoles: ['admin', 'project_manager'],
  },
];

const DEMO_GRAPH_FOLDER =
  typeof import.meta.env.VITE_DEMO_ONEDRIVE_FOLDER_ID === 'string'
    ? import.meta.env.VITE_DEMO_ONEDRIVE_FOLDER_ID.trim() || undefined
    : undefined;

/** Merge optional env OneDrive folder id (showcase) onto base site. */
function enrichSite(s: MockSite): MockSite {
  if (s.id === 'site-alpha' && DEMO_GRAPH_FOLDER) {
    return { ...s, graphFolderId: DEMO_GRAPH_FOLDER };
  }
  return s;
}

export const MOCK_PROJECT_TABS = Array.from(
  new Map(
    MOCK_SITES.map((s) => [s.projectTabId, s.projectTabLabel] as const)
  ).entries()
).map(([id, label]) => ({ id, label }));

export function getSiteById(id: string): MockSite | undefined {
  const s = MOCK_SITES.find((x) => x.id === id);
  return s ? enrichSite(s) : undefined;
}

export function sitesForProjectTab(tabId: string): MockSite[] {
  return MOCK_SITES.filter((s) => s.projectTabId === tabId).map(enrichSite);
}

export function sitesForMaintenanceCategory(
  categoryId: MaintenanceCategoryId
): MockSite[] {
  return MOCK_SITES.filter((s) => s.maintenanceCategory === categoryId).map(
    enrichSite
  );
}

export function canAccessSite(role: DemoRole, site: MockSite): boolean {
  return site.allowedRoles.includes(role);
}
