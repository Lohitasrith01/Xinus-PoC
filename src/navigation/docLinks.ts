import type { MaintenanceCategoryId } from '../data/mockSites';

/** Query params so Documents + ribbon know if user came from Projets or Maintenance. */
export function projectDocumentsHref(siteId: string): string {
  return `/sites/${siteId}/documents?ctx=project`;
}

export function maintenanceDocumentsHref(
  siteId: string,
  categoryId: MaintenanceCategoryId
): string {
  return `/sites/${siteId}/documents?ctx=maintenance&cat=${encodeURIComponent(categoryId)}`;
}

export type DocumentsRouteCtx = 'project' | 'maintenance';

export function parseDocumentsCtx(value: string | null): DocumentsRouteCtx {
  return value === 'maintenance' ? 'maintenance' : 'project';
}

export function isMaintenanceCategoryId(
  id: string | null
): id is MaintenanceCategoryId {
  return id === 'repairing' || id === 'fencing' || id === 'painting';
}
