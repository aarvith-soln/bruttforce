import { useEffect, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, type LucideIcon } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';

export interface NavItem { to: string; labelKey: string; icon: LucideIcon; end?: boolean }
interface Props { role: 'siteManager' | 'supervisor'; nav: NavItem[]; siteName: string }

export default function Shell({ role, nav, siteName }: Props) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  useEffect(() => { document.title = 'BRUTTFORCE | Aarvith'; }, []);

  const sidebar = (
    <aside className="glass-dark flex h-full w-64 flex-col p-4">
      <div className="flex items-start justify-between px-2 pb-4">
        <div>
          <p className="text-lg font-semibold tracking-tight">{t('app.name')}</p>
          <p className="text-sm text-cream/75">{t('app.by')}</p>
        </div>
        <button className="rounded-lg p-1 lg:hidden" onClick={() => setOpen(false)} aria-label={t('common.close')}>
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="mb-3 rounded-xl bg-white/10 px-3 py-2 text-sm">
        <p className="font-medium">{t(`role.${role}`)}</p>
        <p className="text-cream/75">{t('common.site')}: {siteName}</p>
      </div>
      <nav className="flex flex-col gap-1" aria-label={t(`role.${role}`)}>
        {nav.map(({ to, labelKey, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm ${
                isActive ? 'bg-white/15 font-semibold shadow-[inset_3px_0_0_#FF6F5E]' : 'text-cream/85 hover:bg-white/10'
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden />
            <span className="min-w-0 break-words">{t(labelKey)}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Backdrop the glass panels blur over */}
      <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
        <div className="absolute -left-24 -top-32 h-96 w-96 rounded-full bg-teal/25 blur-3xl" />
        <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-coral/25 blur-3xl" />
      </div>

      <div className="fixed inset-y-0 left-0 hidden p-3 lg:block">{sidebar}</div>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 p-3">{sidebar}</div>
        </div>
      )}

      <div className="lg:pl-72">
        <header className="glass sticky top-3 z-30 mx-3 mt-3 flex items-center justify-between gap-3 px-4 py-2.5 lg:mx-4 lg:mr-4">
          <button className="rounded-lg p-1.5 lg:hidden" onClick={() => setOpen(true)} aria-label={t('common.menu')}>
            <Menu className="h-5 w-5" />
          </button>
          <p className="hidden text-sm text-ink/75 lg:block">{t(`role.${role}`)} · {siteName}</p>
          <LanguageSwitcher />
        </header>
        <main className="space-y-6 p-4 lg:p-6"><Outlet /></main>
      </div>
    </div>
  );
}
