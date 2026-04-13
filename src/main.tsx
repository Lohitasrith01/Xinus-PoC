import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MsalProvider } from '@azure/msal-react';
import { PublicClientApplication } from '@azure/msal-browser';
import App from './App';
import { msalConfig } from './auth/msalConfig';
import './styles/global.css';

const msalInstance = new PublicClientApplication(msalConfig);

if (typeof window !== 'undefined') {
  window.addEventListener('pageshow', (ev) => {
    if (ev.persisted) location.reload();
  });
}

void (async () => {
  await msalInstance.initialize();

  const redirect = await msalInstance.handleRedirectPromise();
  if (redirect?.account) {
    msalInstance.setActiveAccount(redirect.account);
  } else {
    const active = msalInstance.getActiveAccount();
    const all = msalInstance.getAllAccounts();
    if (!active && all.length > 0) {
      msalInstance.setActiveAccount(all[0]);
    }
  }

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <MsalProvider instance={msalInstance}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </MsalProvider>
    </StrictMode>
  );
})();
