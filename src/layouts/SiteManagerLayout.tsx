import { LayoutDashboard, ScanLine, Users, CalendarDays, ClipboardList, Truck, FileBarChart } from 'lucide-react';
import Shell, { type NavItem } from '../components/Shell';

const nav: NavItem[] = [
  { to: '/site-manager', labelKey: 'nav.dashboard', icon: LayoutDashboard, end: true },
  { to: '/site-manager/qr-scanner', labelKey: 'nav.qrScanner', icon: ScanLine },
  { to: '/site-manager/workers', labelKey: 'nav.myWorkers', icon: Users },
  { to: '/site-manager/attendance', labelKey: 'nav.attendance', icon: CalendarDays },
  { to: '/site-manager/tasks', labelKey: 'nav.tasks', icon: ClipboardList },
  { to: '/site-manager/transport', labelKey: 'nav.transport', icon: Truck },
  { to: '/site-manager/reports', labelKey: 'nav.reports', icon: FileBarChart },
];
export default function SiteManagerLayout() {
  return <Shell role="siteManager" nav={nav} siteName="Anna Nagar (AN-01)" />;
}
