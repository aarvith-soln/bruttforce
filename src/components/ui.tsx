import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { LucideIcon } from 'lucide-react';

export function GlassCard({ className = '', children }: { className?: string; children: ReactNode }) {
  return <section className={`glass p-5 ${className}`}>{children}</section>;
}

export function StatCard({ label, value, icon: Icon, attention = false }: {
  label: string; value: number | string; icon: LucideIcon; attention?: boolean;
}) {
  return (
    <div className="glass flex items-center gap-4 p-4">
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${attention ? 'bg-coral text-ink' : 'bg-teal text-cream'}`}>
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="text-3xl font-semibold leading-none tabular-nums">{value}</p>
        <p className="mt-1.5 text-sm leading-snug text-ink/75">{label}</p>
      </div>
    </div>
  );
}

// Status colours are used only to communicate real status.
const TONES: Record<string, string> = {
  done: 'bg-emerald-100 text-emerald-900',
  rejected: 'bg-red-100 text-red-900',
  absent: 'bg-red-100 text-red-900',
  pending: 'bg-amber-100 text-amber-900',
  late: 'bg-amber-100 text-amber-900',
};
export function StatusBadge({ status }: { status: keyof typeof TONES }) {
  const { t } = useTranslation();
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${TONES[status]}`}>{t(`status.${status}`)}</span>;
}

export function PageHeader({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      {action}
    </div>
  );
}
