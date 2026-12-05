import { Navigate, Route, Routes } from 'react-router-dom';
import SiteManagerLayout from './layouts/SiteManagerLayout';
import SupervisorLayout from './layouts/SupervisorLayout';
import SiteManagerDashboard from './pages/site-manager/Dashboard';
import SupervisorDashboard from './pages/supervisor/Dashboard';

// TODO: wrap each layout in your role guard (Firebase user -> role from backend).
export default function App() {
  return (
    <Routes>
      <Route path="/site-manager" element={<SiteManagerLayout />}>
        <Route index element={<SiteManagerDashboard />} />
      </Route>
      <Route path="/supervisor" element={<SupervisorLayout />}>
        <Route index element={<SupervisorDashboard />} />
      </Route>
      <Route path="*" element={<Navigate to="/site-manager" replace />} />
    </Routes>
  );
}
