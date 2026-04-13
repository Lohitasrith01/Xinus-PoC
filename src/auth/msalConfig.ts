import { type Configuration, LogLevel } from '@azure/msal-browser';

/** Exact URL Azure must list under SPA redirect URIs (no ?query or #hash) */
export function getRedirectUri(): string {
  const u = new URL(window.location.href);
  u.search = '';
  u.hash = '';
  if (u.pathname === '/' || u.pathname === '') return u.origin + '/';
  return u.href;
}

export const SCOPES = [
  'https://graph.microsoft.com/User.Read',
  'https://graph.microsoft.com/Files.Read',
  'https://graph.microsoft.com/Files.ReadWrite.All',
];

const clientId =
  import.meta.env.VITE_AZURE_CLIENT_ID ||
  'd7e269d1-9ba6-499b-a2af-7ae1e8c1fad0';

const authority =
  import.meta.env.VITE_AZURE_AUTHORITY ||
  'https://login.microsoftonline.com/common';

export const msalConfig: Configuration = {
  auth: {
    clientId,
    authority,
    redirectUri: getRedirectUri(),
    postLogoutRedirectUri: getRedirectUri(),
  },
  cache: {
    cacheLocation: 'sessionStorage',
    storeAuthStateInCookie: false,
  },
  system: {
    loggerOptions: {
      logLevel: import.meta.env.DEV ? LogLevel.Warning : LogLevel.Error,
    },
  },
};
