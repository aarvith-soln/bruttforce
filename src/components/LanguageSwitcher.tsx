import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';
import { LANGUAGES } from '../i18n';

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const current = i18n.language?.split('-')[0] ?? 'en';
  return (
    <label className="flex items-center gap-2 rounded-xl border border-teal/25 bg-white/60 px-3 py-1.5 text-sm">
      <Languages className="h-4 w-4 text-teal" aria-hidden />
      <span className="sr-only">{t('common.language')}</span>
      <select
        value={current}
        onChange={(e) => i18n.changeLanguage(e.target.value)}
        className="bg-transparent font-medium text-ink focus:outline-none"
      >
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code}>{l.label}</option>
        ))}
      </select>
    </label>
  );
}
