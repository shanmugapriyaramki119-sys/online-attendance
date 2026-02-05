import React, { useState, useEffect } from 'react';
import { api } from './services/api';
import AdminDashboard from './components/AdminDashboard';
import TeacherPortal from './components/TeacherPortal';
import StudentReport from './components/StudentReport';

export default function App() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const active = localStorage.getItem('activeUser');
        if (active) {
            setUser(JSON.parse(active));
        }
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        try {
            const u = await api.login(email, password);
            setUser(u);
            localStorage.setItem('activeUser', JSON.stringify(u));
        } catch (err) {
            alert("Login Error: " + err.message);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('activeUser');
        setUser(null);
    };

    if (!user) {
        return (
            <div style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center', 
                height: '100vh', 
                background: '#f0f2f5' 
            }}>
                <form onSubmit={handleLogin} style={{ 
                    background: 'white', 
                    padding: '40px', 
                    borderRadius: '10px', 
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    width: '350px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '15px'
                }}>
                    <h2 style={{ textAlign: 'center', color: '#1a73e8', marginBottom: '10px' }}>College Portal</h2>
                    <input name="email" type="email" placeholder="Email" required style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ddd' }} />
                    <input name="password" type="password" placeholder="Password" required style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ddd' }} />
                    <button type="submit" style={{ 
                        padding: '12px', 
                        background: '#1a73e8', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '5px', 
                        cursor: 'pointer',
                        fontWeight: 'bold'
                    }}>Login</button>
                    <p style={{ fontSize: '12px', color: '#666', textAlign: 'center' }}>
                        Admin: admin@college.com / admin
                    </p>
                </form>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
            <nav style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                background: '#1a73e8', 
                color: 'white', 
                padding: '15px 30px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                <h3 style={{ margin: 0 }}>Attendance System</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <span>{user.name} ({user.role.toUpperCase()})</span>
                    <button onClick={handleLogout} style={{ 
                        background: '#ff4d4d', 
                        color: 'white', 
                        border: 'none', 
                        padding: '8px 15px', 
                        borderRadius: '5px', 
                        cursor: 'pointer' 
                    }}>Logout</button>
                </div>
            </nav>

            <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
                
                {user.role === 'admin' && <AdminDashboard />}
                {user.role === 'teacher' && <TeacherPortal user={user} />}
                {user.role === 'student' && <StudentReport user={user} />}
            </div>
        </div>
    );
}