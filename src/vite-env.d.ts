/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WHATSAPP_NUMBER?: string;
  readonly VITE_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare const __SPONSOR_WALL__: import('./content/schemas/sponsors').SponsorWall;
declare const __GALLERY__: import('./content/schemas/gallery').Gallery;
declare const __FORMATION_MEDIA__: import('./data/categories').FormationMedia;
declare const __HISTORY_PRESENTATION__: import('./data/history').HistoryPresentation;
declare const __INDICATOR_PRESENTATION__: import('./data/indicators').IndicatorPresentation;
declare const __TEAM_PRESENTATION__: import('./data/team').TeamPresentation;
