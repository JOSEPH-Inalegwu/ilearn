import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { MyCourses } from './pages/MyCourses';
import { AllCourses } from './pages/AllCourses';
import { CourseDetail } from './pages/CourseDetail';
import { RecommendedCourses } from './pages/RecommendedCourses';
import { ProgressPage } from './pages/ProgressPage';
import { SavedPage } from './pages/SavedPage';
import { CertificatesPage } from './pages/CertificatesPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/courses" element={<MyCourses />} />
          <Route path="/courses" element={<AllCourses />} />
          <Route path="/courses/recommended" element={<RecommendedCourses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/saved" element={<SavedPage />} />
          <Route path="/certificates" element={<CertificatesPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}