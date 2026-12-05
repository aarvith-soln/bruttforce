# BRUTTFORCE Frontend

Workforce management frontend for **BRUTTFORCE by Aarvith**.
This first drop contains the **Site Manager** and **Supervisor** dashboards, with a glassmorphism
design and English / Tamil / Hindi support.

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS 3
- React Router 6
- react-i18next (English, Tamil, Hindi)
- lucide-react icons
- Fonts via npm (Inter, Noto Sans Tamil, Noto Sans Devanagari), no Google Fonts request

## Run it

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build
npm run preview    # serve the production build
```

Open:

| Route           | Screen                     |
|-----------------|----------------------------|
| `/site-manager` | Site Manager dashboard     |
| `/supervisor`   | Supervisor dashboard       |

## Folder structure

```
src/
  App.tsx                      routes
  main.tsx                     entry: fonts, i18n, router
  index.css                    glass styles (.glass, .glass-dark, buttons)
  components/
    Shell.tsx                  sidebar + top bar + mobile drawer (shared)
    ui.tsx                     GlassCard, StatCard, StatusBadge, PageHeader
    LanguageSwitcher.tsx
  layouts/
    SiteManagerLayout.tsx      Site Manager nav items
    SupervisorLayout.tsx       Supervisor nav items
  pages/
    site-manager/Dashboard.tsx
    supervisor/Dashboard.tsx
  services/
    dashboard.ts               sample data (replace with API calls)
  i18n/
    index.ts                   i18n setup
    locales/en.json ta.json hi.json
```

## Design tokens

Defined in `tailwind.config.js`.

| Token   | Hex       | Use                                               |
|---------|-----------|---------------------------------------------------|
| `cream` | `#F1EEE8` | Page background (about 60%)                       |
| `teal`  | `#0E4F4A` | Sidebar, icons, structure (about 30%)             |
| `coral` | `#FF6F5E` | Main button, alert icons, active marker (about 10%) |
| `ink`   | `#0A2B28` | Text colour (readable on cream and on coral)      |

- No purple or violet.
- Red, green and amber appear only in status badges.
- Coral buttons use dark `ink` text, not white, for readable contrast.
- Glass classes: `.glass` (light panel), `.glass-dark` (sidebar). Browsers without
  `backdrop-filter` fall back to a solid surface.

## Languages

- Files: `src/i18n/locales/en.json`, `ta.json`, `hi.json`.
- Use `t('key.path')` from `useTranslation()`. Never hard-code visible text.
- The chosen language is saved in `localStorage` (`bruttforce_lang`) and sets `<html lang>`.
- To add a language: add a JSON file, register it in `src/i18n/index.ts` (`resources`,
  `supportedLngs`, `LANGUAGES`), and import its font from `@fontsource` in `main.tsx` if needed.
- Tamil and Hindi translations should be reviewed by a native speaker before release.

## Connecting the backend

All dashboard data comes from `src/services/dashboard.ts`. It currently returns **sample data**.

1. Create an API client (axios or fetch) that sends the Firebase ID token as `Authorization: Bearer <token>`.
2. Replace the body of `getSiteManagerData()` and `getSupervisorData()` with real calls.
3. Keep the return types (`SiteManagerData`, `SupervisorData`) so the pages need no changes.
4. Remove the "Sample data" note in each dashboard once live.

## TODO

- [ ] Login screen and Firebase auth
- [ ] Role guard around each layout in `App.tsx`
- [ ] Real API calls in `services/dashboard.ts`
- [ ] Remaining Site Manager screens (QR scanner, workers, attendance, tasks, transport, reports)
- [ ] Remaining Supervisor screens (workers, attendance, missing scans, leave, notifications, profile)
- [ ] Worker and Admin dashboards
- [ ] Native-speaker review of Tamil and Hindi text

## Git workflow

```bash
git clone https://github.com/aarvith-soln/workforce_management.git
cd workforce_management
git checkout develop                       # or: git checkout -b develop
git checkout -b feature/frontend-dashboards
# copy this frontend into the repo's frontend/ folder, then:
cd frontend && npm install && npm run build
cd ..
git add frontend
git commit -m "feat(frontend): site manager and supervisor dashboards with EN/TA/HI"
git push -u origin feature/frontend-dashboards
```

Then open a pull request into `develop`. Do not commit `node_modules/`, `dist/` or `.env` files
(`.gitignore` already covers them).
