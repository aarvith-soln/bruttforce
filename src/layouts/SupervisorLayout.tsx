import { LayoutDashboard, Users, CalendarDays, ScanLine, FileText, Bell, UserCircle } from 'lucide-react';
import Shell, { type NavItem } from '../components/Shell';

const nav: NavItem[] = [
  { to: '/supervisor', labelKey: 'nav.dashboard', icon: LayoutDashboard, end: true },
  { to: '/supervisor/workers', labelKey: 'nav.workers', icon: Users },
  { to: '/supervisor/attendance', labelKey: 'nav.attendance', icon: CalendarDays },
  { to: '/supervisor/missing-scans', labelKey: 'nav.missingScans', icon: ScanLine },
  { to: '/supervisor/leave', labelKey: 'nav.leave', icon: FileText },
  { to: '/supervisor/notifications', labelKey: 'nav.notifications', icon: Bell },
  { to: '/supervisor/profile', labelKey: 'nav.profile', icon: UserCircle },
];
export default function SupervisorLayout() {
  return <Shell role="supervisor" nav={nav} siteName="Anna Nagar (AN-01)" />;
}
