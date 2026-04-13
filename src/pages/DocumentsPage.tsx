import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useMsal } from '@azure/msal-react';
import {
  canAccessSite,
  getSiteById,
  MAINTENANCE_CATEGORY_LABELS,
  type MockSite,
  type MaintenanceCategoryId,
} from '../data/mockSites';
import {
  getDocumentsBrowseMode,
  MAX_PREVIEW_FILES_ALL_ROLES,
  isFileRestrictedHoverDemo,
} from '../data/documentsDemoPolicy';
import {
  isMaintenanceCategoryId,
  parseDocumentsCtx,
  type DocumentsRouteCtx,
} from '../navigation/docLinks';
import { useDemoUser } from '../context/DemoUserContext';
import {
  fetchDriveChildren,
  fetchDriveItem,
  fetchDriveItemThumbnailBestUrl,
  type DriveItem,
} from '../services/graphDrive';
import { FileIcon } from '../components/FileIcon';
import styles from './DocumentsPage.module.css';

type CardOverlay = 'none' | 'open' | 'restricted';

function officeEmbedSrc(item: DriveItem): string | null {
  const ext = (item.name || '').split('.').pop()?.toLowerCase() || '';
  const office = ['docx', 'doc', 'xlsx', 'xls', 'pptx', 'ppt'];
  const src = item['@microsoft.graph.downloadUrl'];
  if (!office.includes(ext) || !src) return null;
  return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(src)}`;
}

function DocumentPreviewCard({
  item,
  thumbUrl,
  fullItem,
  overlay,
}: {
  item: DriveItem;
  thumbUrl: string | null;
  fullItem: DriveItem | null;
  overlay: CardOverlay;
}) {
  const embed =
    overlay === 'open' && fullItem ? officeEmbedSrc(fullItem) : null;
  const webUrl = overlay === 'open' ? fullItem?.webUrl : undefined;

  return (
    <div className={styles.previewCard}>
      <div
        className={styles.previewCardInner}
        tabIndex={overlay === 'open' && webUrl ? 0 : undefined}
      >
        {thumbUrl ? (
          <img className={styles.previewThumb} src={thumbUrl} alt="" />
        ) : embed ? (
          <iframe
            className={styles.previewIframe}
            title="Aperçu Office"
            src={embed}
          />
        ) : (
          <div className={styles.previewPlaceholder}>
            <FileIcon item={item} />
          </div>
        )}
        {overlay === 'open' && webUrl && (
          <div className={styles.previewOverlay}>
            <a
              className={styles.openShadowBtn}
              href={webUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ouvrir dans OneDrive / Office
            </a>
          </div>
        )}
        {overlay === 'restricted' && (
          <div className={styles.previewOverlay}>
            <span className={styles.restrictedBubble}>
              Accès restreint à ce document.
            </span>
          </div>
        )}
      </div>
      <p className={styles.previewLabel}>{item.name}</p>
    </div>
  );
}

function DocumentsBreadcrumb({
  site,
  ctx,
  maintCat,
}: {
  site: MockSite;
  ctx: DocumentsRouteCtx;
  maintCat: MaintenanceCategoryId | null;
}) {
  const cat = maintCat ?? site.maintenanceCategory;
  return (
    <nav className="breadcrumb">
      <Link to="/home">Accueil</Link>
      <span> / </span>
      {ctx === 'maintenance' ? (
        <>
          <Link to="/maintenance">Maintenance</Link>
          <span> / </span>
          <Link to={`/maintenance/${cat}`}>
            {MAINTENANCE_CATEGORY_LABELS[cat]}
          </Link>
          <span> / </span>
          <Link to={`/maintenance/${cat}/${site.id}`}>{site.name}</Link>
          <span> / </span>
        </>
      ) : (
        <>
          <Link to="/projects">Projets</Link>
          <span> / </span>
          <Link to={`/projects/${site.id}`}>{site.name}</Link>
          <span> / </span>
        </>
      )}
      <span>Documents</span>
    </nav>
  );
}

export function DocumentsPage() {
  const { siteId } = useParams<{ siteId: string }>();
  const [searchParams] = useSearchParams();
  const ctx = parseDocumentsCtx(searchParams.get('ctx'));
  const catParam = searchParams.get('cat');
  const maintCat = isMaintenanceCategoryId(catParam) ? catParam : null;
  const site = siteId ? getSiteById(siteId) : undefined;
  const { role } = useDemoUser();
  const { instance, accounts } = useMsal();
  const account = accounts[0] ?? null;

  const browseMode = getDocumentsBrowseMode(role);
  const isBrowse = browseMode === 'browse';

  const [items, setItems] = useState<DriveItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [thumbsById, setThumbsById] = useState<Record<string, string | null>>(
    {}
  );
  const [fullById, setFullById] = useState<Record<string, DriveItem>>({});

  const siteAllowed = site ? canAccessSite(role, site) : false;
  const graphRootId = site?.graphFolderId ?? null;
  const currentFolderId = graphRootId;
  const fetchFullItems = isBrowse && siteAllowed;

  const loadGraph = useCallback(async () => {
    if (!account) return;
    setLoading(true);
    setError(null);
    try {
      const list = await fetchDriveChildren(
        instance,
        account,
        currentFolderId
      );
      const sorted = [...list].sort((a, b) => {
        if (!!a.folder !== !!b.folder) return a.folder ? -1 : 1;
        return (a.name || '').localeCompare(b.name || '', 'fr');
      });
      setItems(sorted);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erreur');
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [account, instance, currentFolderId]);

  useEffect(() => {
    if (!site) return;
    if (!account) {
      setItems([]);
      setError(null);
      return;
    }
    void loadGraph();
  }, [site, account, loadGraph]);

  const previewFiles = useMemo(() => {
    const files = items.filter((i) => !i.folder);
    files.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'fr'));
    return files.slice(0, MAX_PREVIEW_FILES_ALL_ROLES);
  }, [items]);

  const previewFileIds = previewFiles.map((f) => f.id).join('|');

  useEffect(() => {
    if (!fetchFullItems) setFullById({});
  }, [fetchFullItems]);

  useEffect(() => {
    if (!account || previewFiles.length === 0) {
      return;
    }
    let cancelled = false;
    void (async () => {
      const thumbs: Record<string, string | null> = {};
      const fulls: Record<string, DriveItem> = {};
      await Promise.all(
        previewFiles.map(async (f) => {
          const url = await fetchDriveItemThumbnailBestUrl(
            instance,
            account,
            f.id
          );
          thumbs[f.id] = url;
          if (fetchFullItems) {
            try {
              const full = await fetchDriveItem(instance, account, f.id);
              fulls[f.id] = full;
            } catch {
              fulls[f.id] = f;
            }
          }
        })
      );
      if (!cancelled) {
        setThumbsById((prev) => ({ ...prev, ...thumbs }));
        if (fetchFullItems) setFullById((prev) => ({ ...prev, ...fulls }));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [account, instance, fetchFullItems, previewFileIds]);

  if (!site) {
    return (
      <div className="centeredShell">
        <div>
          <h1 className="page-title">Site introuvable</h1>
          <Link to="/home" className="btn-secondary">
            Accueil
          </Link>
        </div>
      </div>
    );
  }

  const backTo =
    ctx === 'maintenance'
      ? `/maintenance/${maintCat ?? site.maintenanceCategory}/${site.id}`
      : `/projects/${site.id}`;

  const showViewerGlobalBar = role === 'viewer';
  const showSiteDeniedGlobalBar = !siteAllowed && role !== 'viewer';

  function cardOverlay(fileIndex: number): CardOverlay {
    if (role === 'viewer') return 'none';
    const hoverRestricted = isFileRestrictedHoverDemo(
      role,
      fileIndex,
      siteAllowed
    );
       if (hoverRestricted) return 'restricted';
    const file = previewFiles[fileIndex];
    const full = file ? fullById[file.id] : undefined;
    if (full?.webUrl) return 'open';
    return 'none';
  }

  return (
    <div>
      <DocumentsBreadcrumb site={site} ctx={ctx} maintCat={maintCat} />
      <h1 className="page-title">Documents — {site.name}</h1>

      {showViewerGlobalBar && (
        <div className={styles.viewerAccessBar}>
          <p className={styles.viewerAccessText}>
            Mode lecture : demandez l’accès pour ouvrir ou modifier les
            documents dans OneDrive.
          </p>
          <button
            type="button"
            className="btn-primary"
            onClick={() =>
              window.alert(
                'Démo : demande d’accès transmise (simulation). En production, lien vers formulaire ou flux IT.'
              )
            }
          >
            Demander l’accès
          </button>
        </div>
      )}

      {showSiteDeniedGlobalBar && (
        <div className={styles.viewerAccessBar}>
          <p className={styles.viewerAccessText}>
            Votre rôle ne permet pas l’accès à ce chantier. Vous pouvez
            toutefois consulter les aperçus ; l’ouverture des fichiers est
            limitée.
          </p>
          <button
            type="button"
            className="btn-primary"
            onClick={() =>
              window.alert(
                'Démo : demande d’accès chantier (simulation).'
              )
            }
          >
            Demander l’accès
          </button>
          <Link to={backTo} className="btn-secondary" style={{ marginTop: 8 }}>
            Retour à la fiche
          </Link>
        </div>
      )}

      {error && (
        <p style={{ color: '#b91c1c', marginBottom: 12 }}>{error}</p>
      )}

      {!account && (
        <p className="page-sub">Connexion Microsoft requise pour charger les fichiers.</p>
      )}

      {account && loading && <p className="page-sub">Chargement…</p>}

      {account && !loading && items.length === 0 && !error && (
        <p className="page-sub">Aucun document à afficher.</p>
      )}

      {account && !loading && previewFiles.length > 0 && (
        <div className={styles.previewStrip}>
          {previewFiles.map((item, index) => (
            <DocumentPreviewCard
              key={item.id}
              item={item}
              thumbUrl={thumbsById[item.id] ?? null}
              fullItem={fetchFullItems ? fullById[item.id] ?? null : null}
              overlay={cardOverlay(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
