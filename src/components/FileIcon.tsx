import type { DriveItem } from '../services/graphDrive';

function IconWord() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden width={40} height={40}>
      <rect width="32" height="32" rx="4" fill="#2B579A" />
      <path
        fill="#fff"
        d="M8 8h3.6l2.4 11.2L16.2 8h3.5l2.3 11.2L24.4 8H28l-3.9 16h-4l-2.1-9.8L15.9 24h-4L8 8z"
      />
    </svg>
  );
}

function IconExcel() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden width={40} height={40}>
      <rect width="32" height="32" rx="4" fill="#217346" />
      <path
        fill="#fff"
        fillOpacity={0.95}
        d="M8.5 8h4.5v5H8.5V8zm0 6.5h4.5v5H8.5v-5zm0 6.5h4.5V26H8.5v-5zM14.5 8H25v4.5H14.5V8zm0 6.5H25V16H14.5v-5zm0 6.5H25V26H14.5v-5z"
      />
    </svg>
  );
}

function IconPPT() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden width={40} height={40}>
      <rect width="32" height="32" rx="4" fill="#D24726" />
      <path
        fill="#fff"
        d="M10 9h8.2c2.6 0 4.2 1.3 4.2 3.6 0 2.4-1.7 3.7-4.5 3.7h-2.1v4.7H10V9zm3.3 2.4v4.6h2c1.3 0 2-.5 2-1.5s-.7-1.5-1.9-1.5h-2.1z"
      />
    </svg>
  );
}

function IconFolder() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden width={40} height={40}>
      <path fill="#f5c800" d="M4 8h9l2 3h13v15a2 2 0 01-2 2H6a2 2 0 01-2-2V8z" />
      <path fill="#d4a800" d="M4 12h24v12a2 2 0 01-2 2H6a2 2 0 01-2-2V12z" />
    </svg>
  );
}

export function FileIcon({ item }: { item: Pick<DriveItem, 'name' | 'folder'> }) {
  if (item.folder) return <IconFolder />;
  const ext = (item.name || '').split('.').pop()?.toLowerCase() || '';
  if (ext === 'docx' || ext === 'doc') return <IconWord />;
  if (ext === 'xlsx' || ext === 'xls' || ext === 'csv') return <IconExcel />;
  if (ext === 'pptx' || ext === 'ppt') return <IconPPT />;
  return (
    <span className="file-icon-emoji">
      {String.fromCodePoint(0x1f4ce)}
    </span>
  );
}

export function fmtSize(b: number): string {
  if (b < 1024) return b + ' o';
  if (b < 1048576) return (b / 1024).toFixed(1) + ' Ko';
  if (b < 1073741824) return (b / 1048576).toFixed(1) + ' Mo';
  return (b / 1073741824).toFixed(2) + ' Go';
}
