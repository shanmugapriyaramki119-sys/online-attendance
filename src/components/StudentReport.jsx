import React, { useState, useEffect } from 'react';

export default function StudentReport({ user }) {
    const [myAttendance, setMyAttendance] = useState([]);

    useEffect(() => {
        
        const allAttendance = JSON.parse(localStorage.getItem('attendance') || '[]');
        const filtered = allAttendance.filter(record => record.studentId === user.id);
        setMyAttendance(filtered);
    }, [user.id]);

    
    const totalClasses = myAttendance.length;
    const presentCount = myAttendance.filter(r => r.status === 'Present').length;
    const absentCount = myAttendance.filter(r => r.status === 'Absent').length;
    const percentage = totalClasses > 0 ? ((presentCount / totalClasses) * 100).toFixed(2) : 0;

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', color: '#1a73e8' }}>Student Academic Report</h2>

            {/* --- PROFILE SECTION --- */}
            <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', marginBottom: '25px', display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                <div style={{ flex: 1, minWidth: '200px' }}>
                    <p><b>Name:</b> {user.name}</p>
                    <p><b>Reg No:</b> {user.id}</p>
                    <p><b>Department:</b> AI & DS</p>
                </div>
                <div style={{ flex: 1, minWidth: '200px' }}>
                    <p><b>Year:</b> {user.year?.toUpperCase() || 'N/A'}</p>
                    <p><b>Email:</b> {user.email}</p>
                    <p><b>Status:</b> <span style={{ color: percentage >= 75 ? 'green' : 'red', fontWeight: 'bold' }}>{percentage >= 75 ? 'Safe' : 'Shortage'}</span></p>
                </div>
            </div>

            {/* --- ANALYTICS CARDS --- */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px', marginBottom: '25px' }}>
                <div style={{ ...statCard, borderBottom: '4px solid #1a73e8' }}>
                    <p>Total Classes</p>
                    <h2>{totalClasses}</h2>
                </div>
                <div style={{ ...statCard, borderBottom: '4px solid #28a745' }}>
                    <p>Present</p>
                    <h2>{presentCount}</h2>
                </div>
                <div style={{ ...statCard, borderBottom: '4px solid #dc3545' }}>
                    <p>Absent</p>
                    <h2>{absentCount}</h2>
                </div>
                <div style={{ ...statCard, borderBottom: '4px solid #f6ad55' }}>
                    <p>Percentage</p>
                    <h2>{percentage}%</h2>
                </div>
            </div>

            {/* --- ATTENDANCE HISTORY TABLE --- */}
            <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
                <h3>Attendance History (Date-wise)</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                    <thead>
                        <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                            <th style={thStyle}>Date</th>
                            <th style={thStyle}>Status</th>
                            <th style={thStyle}>Marked By</th>
                        </tr>
                    </thead>
                    <tbody>
                        {myAttendance.length > 0 ? (
                            myAttendance.map((record, index) => (
                                <tr key={index} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                    <td style={tdStyle}>{record.date}</td>
                                    <td style={{ ...tdStyle, color: record.status === 'Present' ? '#28a745' : '#dc3545', fontWeight: 'bold' }}>
                                        {record.status}
                                    </td>
                                    <td style={tdStyle}>{record.markedBy}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" style={{ textAlign: 'center', padding: '20px', color: '#94a3b8' }}>No attendance records found yet.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

// Styles
const statCard = { background: 'white', padding: '15px', borderRadius: '10px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' };
const thStyle = { padding: '12px', textAlign: 'left', fontSize: '14px', color: '#64748b' };
const tdStyle = { padding: '12px', fontSize: '15px' };