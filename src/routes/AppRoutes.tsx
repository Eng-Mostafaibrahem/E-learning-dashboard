import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { requireAuth } from '../hoc/requireAuth';

import Home from '../pages/Home';
import Dashboard from '../pages/Dashboard';
import Quizzes from '../pages/Quizzes';
import Exam from '../pages/Exam';
import Layout from '../layout/Layout';

const ProtectedMain = requireAuth(Layout);
const ProtectedDashboard = requireAuth(Dashboard);
const ProtectedQuizzes = requireAuth(Quizzes);
const ProtectedExam = requireAuth(Exam);

const AppRoutes: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route
        path="/"
        element={
          isAuthenticated ? <Navigate to="/dashboard" replace /> : <Home />
        }
      />

      <Route path="/dashboard" element={<ProtectedMain />}>
        <Route index element={<ProtectedDashboard />} />
        <Route path="quizzes" element={<ProtectedQuizzes />} />
        <Route path="exam/:examId" element={<ProtectedExam />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;