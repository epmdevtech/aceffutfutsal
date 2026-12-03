/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WHATSAPP_NUMBER?: string;
  readonly VITE_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare const __SPONSOR_WALL__: import('./content/schemas/sponsors').SponsorWall;
declare const __SPONSOR_INQUIRY__:
  import('./data/sponsor-inquiry').SponsorInquiry | null;
declare const __ACHIEVEMENTS_PRESENTATION__: import('./data/achievements').AchievementsPresentation;
declare const __EDITORIAL_POSTS__:
  import('./content/schemas/post').Post[] | null;
declare const __GALLERY__: import('./content/schemas/gallery').Gallery;
declare const __FORMATION_MEDIA__: import('./data/categories').FormationMedia;
declare const __HISTORY_PRESENTATION__: import('./data/history').HistoryPresentation;
declare const __INDICATOR_PRESENTATION__: import('./data/indicators').IndicatorPresentation;
declare const __SOCIAL_PROGRAM__:
  import('./data/social-program').SocialProgram | null;
declare const __TEAM_PRESENTATION__: import('./data/team').TeamPresentation;
declare const __TRAJECTORY_DEMO__:
  import('./data/trajectory-demo').TrajectoryDemo | null;
declare const __TRANSPARENCY__:
  import('./data/transparency').Transparency | null;
