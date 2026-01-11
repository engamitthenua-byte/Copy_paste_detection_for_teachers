import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import StudentEditor from './pages/StudentEditor';
import TeacherDashboard from './pages/TeacherDashboard';
import SubmissionDetail from './pages/SubmissionDetail';
import Login from './pages/Login';
import Register from './pages/Register';

function ProtectedRoute({ children, requiredRole }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <div>Loading...</div>;

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" replace />; // Or unauthorized page
  }

  return children;
}

function Home() {
  const { user, logout } = useAuth();

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', textAlign: 'center' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem', background: 'linear-gradient(to right, #8b5cf6, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Distraction-Free Writing
      </h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem', fontSize: '1.25rem' }}>
        Focus on your thoughts. We'll handle the rest.
      </p>

      {user ? (
        <div className="flex flex-col gap-4 items-center">
          <p>Welcome back, <strong>{user.username}</strong> ({user.role})</p>
          <div className="flex gap-4">
            {user.role === 'student' && <Link to="/write" className="btn btn-primary">Start Writing</Link>}
            {user.role === 'teacher' && <Link to="/teacher" className="btn" style={{ background: 'var(--color-bg-secondary)', color: 'white' }}>Teacher Dashboard</Link>}
            <button onClick={logout} className="btn" style={{ border: '1px solid var(--color-danger)', color: 'var(--color-danger)' }}>Logout</button>
          </div>
        </div>
      ) : (
        <div className="flex gap-4">
          <Link to="/login" className="btn btn-primary">Login</Link>
          <Link to="/register" className="btn" style={{ background: 'var(--color-bg-secondary)', color: 'white' }}>Register</Link>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/write"
            element={
              <ProtectedRoute requiredRole="student">
                <StudentEditor />
              </ProtectedRoute>
            }
          />

          <Route
            path="/teacher"
            element={
              <ProtectedRoute requiredRole="teacher">
                <TeacherDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/teacher/submission/:id"
            element={
              <ProtectedRoute requiredRole="teacher">
                <SubmissionDetail />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
