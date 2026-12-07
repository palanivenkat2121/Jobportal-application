
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useCallback } from 'react';

import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Profile from './pages/Profile';
import JobDetails from './pages/JobDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import MyApplications from './pages/MyApplications';
import InterviewTracker from './pages/InterviewTracker';
import AdminRoute from './components/AdminRoute';
import AdminDashboard from './pages/AdminDashboard';

function App() {

    const [isLoggedIn, setIsLoggedIn] = useState(() => {
        return Boolean(localStorage.getItem('token'));
    });

    // Get the logged-in user's role
    const [role, setRole] = useState(() => {
        return localStorage.getItem('role');
    });

    // Handle successful login
    const handleLogin = (userRole) => {
        setIsLoggedIn(true);
        setRole(userRole);
    };

    // Handle logout
    const handleLogout = useCallback(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('userEmail');

        setIsLoggedIn(false);
        setRole(null);
    }, []);

    return (
        <BrowserRouter>

            <Navbar
                isLoggedIn={isLoggedIn}
                role={role}
                onLogout={handleLogout}
            />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/jobs" element={<Jobs />} />

                <Route
                    path="/job-details/:id"
                    element={<JobDetails onLogout={handleLogout} />}
                />

                <Route
                    path="/login"
                    element={<Login onLogin={handleLogin} />}
                />

                <Route path="/register" element={<Register />} />

                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute isLoggedIn={isLoggedIn}>
                            <Profile onLogout={handleLogout} />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/applications"
                    element={
                        <ProtectedRoute isLoggedIn={isLoggedIn}>
                            <MyApplications onLogout={handleLogout} />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/interviews"
                    element={
                        <ProtectedRoute isLoggedIn={isLoggedIn}>
                            <InterviewTracker />
                        </ProtectedRoute>
                    }
                />

                <Route
    path="/admin"
    element={
        <AdminRoute isLoggedIn={isLoggedIn} role={role}>
            <AdminDashboard />
        </AdminRoute>
    }
/>

            </Routes>

        </BrowserRouter>
    );
}

export default App;
