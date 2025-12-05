import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import EnvironmentProbe from './pages/EnvironmentProbe';
import Strategy from './pages/Strategy';
import BuildDeploy from './pages/BuildDeploy';
import Verification from './pages/Verification';
import Settings from './pages/Settings';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/probe" element={<EnvironmentProbe />} />
          <Route path="/strategy" element={<Strategy />} />
          <Route path="/build" element={<BuildDeploy />} />
          <Route path="/verify" element={<Verification />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}
