import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Users, UserCheck, UserX, LogOut, ClipboardList, ScanLine } from 'lucide-react';
import { GlassCard, PageHeader, StatCard, StatusBadge } from '../../components/ui';
import { getSiteManagerData, type SiteManagerData } from '../../services/dashboard';

export default function SiteManagerDashboard() {
  const { t } = useTranslation();
  const [data, setData] = useState<SiteManagerData | null>(null);
  useEffect(() => { getSiteManagerData().then(setData); }, []);
  if (!data) return null;
  const { stats } = data;

  return (
    <>
      <PageHeader
        title={t('sm.title')}
        action={<Link to="/site-manager/qr-scanner" className="btn-coral"><ScanLine className="h-4 w-4" aria-hidden />{t('sm.openScanner')}</Link>}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label={t('kpi.assigned')} value={stats.assigned} icon={Users} />
        <StatCard label={t('kpi.present')} value={stats.present} icon={UserCheck} />
        <StatCard label={t('kpi.absent')} value={stats.absent} icon={UserX} attention />
        <StatCard label={t('sm.pendingCheckouts')} value={stats.pendingCheckouts} icon={LogOut} attention />
        <StatCard label={t('sm.activeTasks')} value={stats.activeTasks} icon={ClipboardList} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2">
          <h2 className="mb-3 text-lg font-semibold">{t('sm.recentScans')}</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead>
                <tr className="border-b border-teal/15 text-ink/70">
                  <th className="py-2 pr-4 font-medium">{t('table.time')}</th>
                  <th className="py-2 pr-4 font-medium">{t('table.worker')}</th>
                  <th className="py-2 pr-4 font-medium">{t('table.event')}</th>
                  <th className="py-2 font-medium">{t('table.status')}</th>
                </tr>
              </thead>
              <tbody>
                {data.scans.map((s, i) => (
                  <tr key={i} className="border-b border-teal/10 last:border-0">
                    <td className="py-2.5 pr-4 tabular-nums">{s.time}</td>
                    <td className="py-2.5 pr-4 font-medium">{s.worker}</td>
                    <td className="py-2.5 pr-4">{t(`event.${s.event}`)}</td>
                    <td className="py-2.5"><StatusBadge status={s.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        <GlassCard>
          <h2 className="mb-3 text-lg font-semibold">{t('sm.notifications')}</h2>
          <ul className="space-y-3 text-sm">
            {data.notifications.map((n) => (
              <li key={n} className="rounded-xl bg-white/50 px-3 py-2.5 leading-snug">{t(`sm.${n}`)}</li>
            ))}
          </ul>
        </GlassCard>
      </div>
      <p className="text-xs text-ink/65">{t('common.demo')}</p>
    </>
  );
}
