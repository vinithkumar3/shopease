/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_METAMATE_REQUEST_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
