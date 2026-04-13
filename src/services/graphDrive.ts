import type { AuthenticationResult, PublicClientApplication } from '@azure/msal-browser';
import { SCOPES } from '../auth/msalConfig';

export type DriveItem = {
  id: string;
  name?: string;
  folder?: Record<string, unknown>;
  size?: number;
  lastModifiedDateTime?: string;
  webUrl?: string;
  file?: Record<string, unknown>;
  '@microsoft.graph.downloadUrl'?: string;
};

export async function acquireToken(
  instance: PublicClientApplication,
  account: NonNullable<ReturnType<PublicClientApplication['getActiveAccount']>>
): Promise<AuthenticationResult> {
  return instance.acquireTokenSilent({ scopes: SCOPES, account });
}

export async function graphFetchJson<T>(
  accessToken: string,
  path: string
): Promise<T> {
  const res = await fetch('https://graph.microsoft.com/v1.0' + path, {
    headers: { Authorization: 'Bearer ' + accessToken },
  });
  if (!res.ok) throw new Error('Graph ' + res.status);
  return res.json() as Promise<T>;
}

export async function fetchMe(
  instance: PublicClientApplication,
  account: NonNullable<ReturnType<PublicClientApplication['getActiveAccount']>>
) {
  const { accessToken } = await acquireToken(instance, account);
  return graphFetchJson<{ displayName?: string; mail?: string; userPrincipalName?: string }>(
    accessToken,
    '/me'
  );
}

export async function fetchDriveChildren(
  instance: PublicClientApplication,
  account: NonNullable<ReturnType<PublicClientApplication['getActiveAccount']>>,
  folderId: string | null
): Promise<DriveItem[]> {
  const { accessToken } = await acquireToken(instance, account);
  const path = folderId
    ? `/me/drive/items/${folderId}/children?$top=200&$orderby=name`
    : '/me/drive/root/children?$top=200&$orderby=name';
  const data = await graphFetchJson<{ value?: DriveItem[] }>(accessToken, path);
  return data.value || [];
}

export async function fetchDriveItem(
  instance: PublicClientApplication,
  account: NonNullable<ReturnType<PublicClientApplication['getActiveAccount']>>,
  itemId: string
): Promise<DriveItem> {
  const { accessToken } = await acquireToken(instance, account);
  return graphFetchJson<DriveItem>(accessToken, `/me/drive/items/${itemId}`);
}

type ThumbnailSet = {
  large?: { url?: string };
  medium?: { url?: string };
  small?: { url?: string };
};

/** Prefer large, then medium, then small (Graph may not generate all sizes). */
export async function fetchDriveItemThumbnailBestUrl(
  instance: PublicClientApplication,
  account: NonNullable<ReturnType<PublicClientApplication['getActiveAccount']>>,
  itemId: string
): Promise<string | null> {
  try {
    const { accessToken } = await acquireToken(instance, account);
    const data = await graphFetchJson<{
      value?: ThumbnailSet[];
    }>(accessToken, `/me/drive/items/${itemId}/thumbnails`);
    const t = data.value?.[0];
    if (!t) return null;
    return t.large?.url ?? t.medium?.url ?? t.small?.url ?? null;
  } catch {
    return null;
  }
}
