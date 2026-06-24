import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Invoice from "./pages/Invoice";
import Schedule from "./pages/Schedule";
import Messages from "./pages/Messages";
import NotificationSystem from "./pages/NotificationSystem";
import Settings from "./pages/Settings";
import Layout from "./components/Layout";

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected/Layout routes */}
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/invoice" element={<Invoice />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/messages/*" element={<Messages />} />
        <Route path="/notification" element={<NotificationSystem />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;