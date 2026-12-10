/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WHATSAPP_NUMBER: string | undefined;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
