import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import Login from './pages/Login';
import Register from './pages/Register';
import MainLayout from './components/MainLayout';
import Dashboard from './pages/Dashboard';
import TrainingPlan from './pages/TrainingPlan';
import TodayCheckIn from './pages/TodayCheckIn';
import ExerciseLog from './pages/ExerciseLog';
import DietLog from './pages/DietLog';
import BodyData from './pages/BodyData';
import GoalProgress from './pages/GoalProgress';
import CourseAppointment from './pages/CourseAppointment';
import FitnessCalendar from './pages/FitnessCalendar';
import Achievements from './pages/Achievements';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import Statistics from './pages/Statistics';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('fitness_token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    localStorage.setItem('fitness_token', 'mock_token');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('fitness_token');
    setIsAuthenticated(false);
  };

  return (
    <ConfigProvider locale={zhCN}>
      <Router>
        <Routes>
          <Route path="/login" element={!isAuthenticated ? <Login onLogin={handleLogin} /> : <Navigate to="/dashboard" />} />
          <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" />} />
          <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
          
          {isAuthenticated && (
            <Route path="/" element={<MainLayout onLogout={handleLogout} />}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="training-plan" element={<TrainingPlan />} />
              <Route path="today-checkin" element={<TodayCheckIn />} />
              <Route path="exercise-log" element={<ExerciseLog />} />
              <Route path="diet-log" element={<DietLog />} />
              <Route path="body-data" element={<BodyData />} />
              <Route path="goal-progress" element={<GoalProgress />} />
              <Route path="course-appointment" element={<CourseAppointment />} />
              <Route path="fitness-calendar" element={<FitnessCalendar />} />
              <Route path="achievements" element={<Achievements />} />
              <Route path="leaderboard" element={<Leaderboard />} />
              <Route path="profile" element={<Profile />} />
              <Route path="statistics" element={<Statistics />} />
            </Route>
          )}
          
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </ConfigProvider>
  );
}

export default App;
