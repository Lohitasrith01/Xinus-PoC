import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useMsal } from '@azure/msal-react';
import { fetchMe } from '../services/graphDrive';
import type { DemoRole } from '../data/mockSites';

const DEMO_ROLE_KEY = 'xinus-demo-role';

function emailToDemoRole(email: string | undefined): DemoRole {
  if (!email) return 'viewer';
  const lower = email.toLowerCase();
  if (lower.includes('admin')) return 'admin';
  if (lower.includes('pm') || lower.includes('project')) return 'project_manager';
  if (lower.includes('maint')) return 'maintenance_lead';
  return 'viewer';
}

function readStoredRole(): DemoRole | null {
  try {
    const v = sessionStorage.getItem(DEMO_ROLE_KEY);
    if (
      v === 'viewer' ||
      v === 'project_manager' ||
      v === 'maintenance_lead' ||
      v === 'admin'
    )
      return v;
  } catch {
    /* ignore */
  }
  return null;
}

type DemoUserState = {
  displayName: string;
  email: string;
  role: DemoRole;
  setRole: (r: DemoRole) => void;
  loading: boolean;
};

const DemoUserContext = createContext<DemoUserState | null>(null);

export function DemoUserProvider({ children }: { children: ReactNode }) {
  const { instance, accounts } = useMsal();
  const account = accounts[0] ?? null;
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRoleState] = useState<DemoRole>('viewer');
  const [loading, setLoading] = useState(true);

  const setRole = useCallback((r: DemoRole) => {
    setRoleState(r);
    try {
      sessionStorage.setItem(DEMO_ROLE_KEY, r);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (!account) {
      setDisplayName('');
      setEmail('');
      setRoleState('viewer');
      setLoading(false);
      return;
    }

    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const me = await fetchMe(instance, account);
        if (cancelled) return;
        const mail = me.mail || me.userPrincipalName || '';
        setDisplayName(me.displayName || mail || 'Utilisateur');
        setEmail(mail);
        const stored = readStoredRole();
        setRoleState(stored ?? emailToDemoRole(mail));
      } catch {
        if (!cancelled) {
          const mail = account.username || '';
          setDisplayName(account.name || mail || 'Utilisateur');
          setEmail(mail);
          const stored = readStoredRole();
          setRoleState(stored ?? emailToDemoRole(mail));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [account, instance]);

  const value = useMemo(
    () => ({
      displayName,
      email,
      role,
      setRole,
      loading,
    }),
    [displayName, email, role, setRole, loading]
  );

  return (
    <DemoUserContext.Provider value={value}>{children}</DemoUserContext.Provider>
  );
}

export function useDemoUser(): DemoUserState {
  const ctx = useContext(DemoUserContext);
  if (!ctx) throw new Error('useDemoUser outside DemoUserProvider');
  return ctx;
}

export const DEMO_ROLE_LABELS: Record<DemoRole, string> = {
  viewer: 'Lecture',
  project_manager: 'Chef de projet',
  maintenance_lead: 'Maintenance',
  admin: 'Administrateur',
};
