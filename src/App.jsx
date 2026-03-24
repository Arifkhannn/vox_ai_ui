import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AdminLayout from "./layout/AdminLayout";
import Dashboard from "./pages/Dashboard";
import DataPool from "./pages/DataPool";
import Integrations from "./pages/Integrations";
import Schedule from "./pages/Schedule";
import Sectors from "./pages/Sectors";
import UserManagement from "./pages/UserManagement";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <AdminLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/data-pool" element={<DataPool />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/integrations" element={<Integrations />} />
          <Route path="/sectors" element={<Sectors />} />
          <Route path="/user-management" element={<UserManagement />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AdminLayout>
    </BrowserRouter>
  );
}

export default App;
