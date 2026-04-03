import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { AuthPage } from './pages/Auth';
import { MotionVideoTool } from './pages/tools/MotionVideoTool';
import { VFXTool } from './pages/tools/VFXTool';
import { LipSyncTool } from './pages/tools/LipSyncTool';
import { BulkMotionTool } from './pages/tools/BulkMotionTool';
import { LUTTool } from './pages/tools/LUTTool';
import { Terms, Privacy } from './pages/Legal';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          
          {/* Authentication */}
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/signup" element={<AuthPage mode="signup" />} />
          
          {/* Protected Dashboard */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* Protected Tools */}
          <Route path="/tool/motion-video" element={<ProtectedRoute><MotionVideoTool /></ProtectedRoute>} />
          <Route path="/tool/vfx" element={<ProtectedRoute><VFXTool /></ProtectedRoute>} />
          <Route path="/tool/lip-sync" element={<ProtectedRoute><LipSyncTool /></ProtectedRoute>} />
          <Route path="/tool/motion-bulk" element={<ProtectedRoute><BulkMotionTool /></ProtectedRoute>} />
          <Route path="/tool/lut" element={<ProtectedRoute><LUTTool /></ProtectedRoute>} />

          {/* Legal */}
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
