// Sample data matching the Part 2B gallery. Replace each function body with an API call
// to your FastAPI backend (e.g. api.get(...)) and keep the return shapes.
export interface ScanRow { time: string; worker: string; event: 'checkIn' | 'checkOut'; status: 'done' | 'rejected' }
export interface SiteManagerData {
  site: { name: string; code: string };
  stats: { assigned: number; present: number; absent: number; pendingCheckouts: number; activeTasks: number };
  scans: ScanRow[];
  notifications: ('n1' | 'n2' | 'n3' | 'n4')[];
}
export interface SupervisorData {
  site: { name: string; code: string };
  stats: { assigned: number; present: number; absent: number; missingScans: number; pendingLeave: number; alerts: number };
  missing: { code: string; worker: string; shift: string }[];
  leave: { id: string; worker: string; type: 'annual' | 'medical'; from: string; to: string }[];
}

export async function getSiteManagerData(): Promise<SiteManagerData> {
  return {
    site: { name: 'Anna Nagar', code: 'AN-01' },
    stats: { assigned: 80, present: 74, absent: 6, pendingCheckouts: 3, activeTasks: 12 },
    scans: [
      { time: '07:58', worker: 'Ravi Kumar', event: 'checkIn', status: 'done' },
      { time: '07:56', worker: 'Arjun J', event: 'checkIn', status: 'done' },
      { time: '07:54', worker: 'Unknown QR', event: 'checkIn', status: 'rejected' },
      { time: '07:52', worker: 'Deepak V', event: 'checkIn', status: 'done' },
      { time: '07:51', worker: 'Karthik Arun', event: 'checkIn', status: 'done' },
    ],
    notifications: ['n1', 'n2', 'n3', 'n4'],
  };
}

export async function getSupervisorData(): Promise<SupervisorData> {
  return {
    site: { name: 'Anna Nagar', code: 'AN-01' },
    stats: { assigned: 45, present: 38, absent: 4, missingScans: 3, pendingLeave: 2, alerts: 1 },
    missing: [
      { code: 'W-0201', worker: 'Karthik Arun', shift: '08:00-17:00' },
      { code: 'W-0251', worker: 'Deepak V', shift: '08:00-17:00' },
      { code: 'W-0281', worker: 'Hari K', shift: '20:00-05:00' },
    ],
    leave: [
      { id: 'L-21', worker: 'Lakshmi R', type: 'annual', from: '2026-11-29', to: '2026-12-01' },
      { id: 'L-22', worker: 'Suresh B', type: 'medical', from: '2026-11-30', to: '2026-12-02' },
    ],
  };
}
