import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Users, UserCheck, UserX, ScanLine, FileText, BellRing } from 'lucide-react';
import { GlassCard, PageHeader, StatCard } from '../../components/ui';
import { getSupervisorData, type SupervisorData } from '../../services/dashboard';

export default function SupervisorDashboard() {
  const { t, i18n } = useTranslation();
  const [data, setData] = useState<SupervisorData | null>(null);
  useEffect(() => { getSupervisorData().then(setData); }, []);
  if (!data) return null;
  const { stats } = data;
  const fmt = new Intl.DateTimeFormat(i18n.language, { day: 'numeric', month: 'short' });
  const range = (a: string, b: string) => `${fmt.format(new Date(a))} – ${fmt.format(new Date(b))}`;

  return (
    <>
      <PageHeader title={t('sup.title')} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label={t('kpi.assigned')} value={stats.assigned} icon={Users} />
        <StatCard label={t('kpi.present')} value={stats.present} icon={UserCheck} />
        <StatCard label={t('kpi.absent')} value={stats.absent} icon={UserX} attention />
        <StatCard label={t('sup.missingScans')} value={stats.missingScans} icon={ScanLine} attention />
        <StatCard label={t('sup.pendingLeave')} value={stats.pendingLeave} icon={FileText} />
        <StatCard label={t('sup.alerts')} value={stats.alerts} icon={BellRing} attention />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <GlassCard>
          <h2 className="mb-3 text-lg font-semibold">{t('sup.missingList')}</h2>
          <ul className="space-y-2">
            {data.missing.map((m) => (
              <li key={m.code} className="rounded-xl bg-white/50 px-3 py-2.5">
                <p className="font-medium">{m.worker}</p>
                <p className="text-sm text-ink/70">{m.code} · {m.shift}</p>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard>
          <h2 className="mb-3 text-lg font-semibold">{t('sup.leaveList')}</h2>
          <ul className="space-y-2">
            {data.leave.map((l) => (
              <li key={l.id} className="flex items-center justify-between gap-3 rounded-xl bg-white/50 px-3 py-2.5">
                <div className="min-w-0">
                  <p className="font-medium">{l.worker}</p>
                  <p className="text-sm text-ink/70">{t(`leaveType.${l.type}`)} · {range(l.from, l.to)}</p>
                </div>
                {/* TODO: link to /supervisor/leave/:id once that page exists */}
                <button className="btn-quiet shrink-0">{t('sup.review')}</button>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
      <p className="text-xs text-ink/65">{t('common.demo')}</p>
    </>
  );
}
