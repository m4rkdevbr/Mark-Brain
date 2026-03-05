import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import ChatDashboard from './pages/ChatDashboard';
import Profile from './pages/Profile';
import GlobalSettings from './pages/GlobalSettings';
import ApiIntegrations from './pages/ApiIntegrations';
import Agents from './pages/Agents';
import DataAi from './pages/DataAi';
import ChatHistory from './pages/ChatHistory';
import ManageMcp from './pages/ManageMcp';
import Memory from './pages/Memory';
import Library from './pages/Library';
import AddSkill from './pages/AddSkill';
import Skills from './pages/Skills';
import Workflows from './pages/Workflows';
import SkillConfig from './pages/SkillConfig';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<ChatDashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<GlobalSettings />} />
          <Route path="integrations" element={<ApiIntegrations />} />
          <Route path="agents" element={<Agents />} />
          <Route path="data-ai" element={<DataAi />} />
          <Route path="history" element={<ChatHistory />} />
          <Route path="mcp" element={<ManageMcp />} />
          <Route path="memory" element={<Memory />} />
          <Route path="library" element={<Library />} />
          <Route path="skills/new" element={<AddSkill />} />
          <Route path="skills" element={<Skills />} />
          <Route path="workflows" element={<Workflows />} />
          <Route path="skills/:id" element={<SkillConfig />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
