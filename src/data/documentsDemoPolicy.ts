import type { DemoRole } from './mockSites';

/** Demo-only UI gating (not Microsoft ACLs). */
export type DocumentsBrowseMode = 'preview_only' | 'browse';

export function getDocumentsBrowseMode(role: DemoRole): DocumentsBrowseMode {
  return role === 'viewer' ? 'preview_only' : 'browse';
}

/** Same list length for all roles; cap only for Graph/perf. */
export const MAX_PREVIEW_FILES_ALL_ROLES = 48;

/**
 * Demo: which files show a "restricted" hover state for browse roles.
 * Viewer uses a global "request access" row instead of per-file restriction.
 */
export function isFileRestrictedHoverDemo(
  role: DemoRole,
  fileIndex: number,
  siteAllowed: boolean
): boolean {
  if (!siteAllowed) return true;
  if (role === 'viewer') return false;
  if (role === 'admin') return fileIndex % 5 === 4;
  if (role === 'project_manager') return fileIndex % 3 === 2;
  if (role === 'maintenance_lead') return fileIndex % 4 === 3;
  return false;
}
