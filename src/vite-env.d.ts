/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AZURE_CLIENT_ID: string;
  readonly VITE_AZURE_AUTHORITY: string;
  /** OneDrive folder driveItem id for demo (e.g. site-alpha). See .env.example. */
  readonly VITE_DEMO_ONEDRIVE_FOLDER_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
