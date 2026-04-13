import { Navigate } from 'react-router-dom';
import { useIsAuthenticated, useMsal } from '@azure/msal-react';
import { InteractionStatus } from '@azure/msal-browser';

export function RootRedirect() {
  const { inProgress } = useMsal();
  const isAuthenticated = useIsAuthenticated();

  if (
    inProgress === InteractionStatus.Startup ||
    inProgress === InteractionStatus.HandleRedirect
  ) {
    return <div className="page-loading">Chargement…</div>;
  }

  if (isAuthenticated) {
    return <Navigate to="/home" replace />;
  }
  return <Navigate to="/login" replace />;
}
