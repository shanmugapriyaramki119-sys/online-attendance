import React, { useState, useEffect } from 'react';

const cardStyle = { background: 'white', padding: '15px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', textAlign: 'center' };
const activeBtn = { padding: '10px 15px', background: '#1a73e8', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight:'bold' };
const inactiveBtn = { padding: '10px 15px', background: '#eee', color: 'black', border: 'none', borderRadius: '5px', cursor: 'pointer' };

export default function AdminDashboard() {
    const [tab, setTab] = useState('students'); 
    const [selectedYear, setSelectedYear] = useState('year1'); 
    const [reportYear, setReportYear] = useState('all'); 
    const [dataLists, setDataLists] = useState({
        year1: [], year2: [], year3: [], year4: [],
        teachers: [], subjects: [], attendance: []
    });
    const [formData, setFormData] = useState({ name: '', id: '' });

    const loadData = () => {
        const y1 = JSON.parse(localStorage.getItem('year1') || '[]');
        const y2 = JSON.parse(localStorage.getItem('year2') || '[]');
        const y3 = JSON.parse(localStorage.getItem('year3') || '[]');
        const y4 = JSON.parse(localStorage.getItem('year4') || '[]');
        const t = JSON.parse(localStorage.getItem('teachers') || '[]');
        const s = JSON.parse(localStorage.getItem('subjects') || '[]');
        const a = JSON.parse(localStorage.getItem('attendance') || '[]');
        setDataLists({ year1: y1, year2: y2, year3: y3, year4: y4, teachers: t, subjects: s, attendance: a });
    };

    useEffect(() => { loadData(); }, [tab, selectedYear]);

    const handleAdd = (e) => {
        e.preventDefault();
        let targetKey = tab === 'students' ? selectedYear : tab;
        const current = JSON.parse(localStorage.getItem(targetKey) || '[]');
        localStorage.setItem(targetKey, JSON.stringify([...current, { name: formData.name, id: formData.id }]));
        
        
        if (tab === 'students' || tab === 'teachers') {
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            users.push({
                email: formData.id.toLowerCase() + "@aids.college.com",
                password: "123",
                role: tab === 'teachers' ? 'teacher' : 'student',
                name: formData.name, id: formData.id, year: tab === 'students' ? selectedYear : null
            });
            localStorage.setItem('users', JSON.stringify(users));
        }
        setFormData({ name: '', id: '' });
        loadData();
        alert("Added Successfully!");
    };

    const handleDelete = (itemId, type) => {
        if(!window.confirm("Are you Sure?")) return;
        const current = JSON.parse(localStorage.getItem(type) || '[]');
        localStorage.setItem(type, JSON.stringify(current.filter(i => i.id !== itemId)));
        
        if(type === 'teachers' || type === 'year1' || type === 'year2' || type === 'year3' || type === 'year4') {
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            localStorage.setItem('users', JSON.stringify(users.filter(u => u.id !== itemId)));
        }
        loadData();
    };

    const filteredAttendance = dataLists.attendance.filter(r => 
        (reportYear === 'all' || r.year === reportYear)
    );

    return (
        <div style={{ padding: '20px' }}>
            <h2 style={{textAlign:'center', color:'#1a73e8'}}>AI & DS - HOD Natarajan</h2>

            {/* --- TOP STATS (Subjects added back here) --- */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px', marginBottom: '20px' }}>
                <div style={cardStyle}><h5>Faculty</h5><h3>{dataLists.teachers.length}</h3></div>
                <div style={cardStyle}><h5>Total Subjects</h5><h3>{dataLists.subjects.length}</h3></div>
                <div style={cardStyle}><h5>Total Students</h5><h3>{dataLists.year1.length + dataLists.year2.length + dataLists.year3.length + dataLists.year4.length}</h3></div>
            </div>

            {/* --- NAV TABS (Manage Subjects included) --- */}
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', justifyContent:'center', flexWrap:'wrap' }}>
                <button onClick={() => setTab('students')} style={tab === 'students' ? activeBtn : inactiveBtn}>Manage Students</button>
                <button onClick={() => setTab('teachers')} style={tab === 'teachers' ? activeBtn : inactiveBtn}>Manage Faculty</button>
                <button onClick={() => setTab('subjects')} style={tab === 'subjects' ? activeBtn : inactiveBtn}>Manage Subjects</button>
                <button onClick={() => setTab('reports')} style={tab === 'reports' ? activeBtn : inactiveBtn}>Dept. Reports</button>
            </div>

            {tab !== 'reports' ? (
                <div style={{background:'white', padding:'20px', borderRadius:'10px', boxShadow:'0 2px 10px rgba(0,0,0,0.1)'}}>
                    <h3>Manage {tab.toUpperCase()}</h3>
                    {tab === 'students' && (
                        <select value={selectedYear} onChange={(e)=>setSelectedYear(e.target.value)} style={{marginBottom:'15px', padding:'8px'}}>
                            <option value="year1">1st Year</option><option value="year2">2nd Year</option>
                            <option value="year3">3rd Year</option><option value="year4">4th Year</option>
                        </select>
                    )}
                    <form onSubmit={handleAdd} style={{display:'flex', gap:'10px', marginBottom:'20px'}}>
                        <input placeholder={tab === 'subjects' ? "Subject Name" : "Name"} value={formData.name} onChange={(e)=>setFormData({...formData, name:e.target.value})} required style={{flex:1, padding:'10px'}} />
                        <input placeholder={tab === 'subjects' ? "Subject Code" : "ID / Reg No"} value={formData.id} onChange={(e)=>setFormData({...formData, id:e.target.value})} required style={{flex:1, padding:'10px'}} />
                        <button type="submit" style={{background:'#28a745', color:'white', border:'none', padding:'10px 20px', borderRadius:'5px'}}>Add</button>
                    </form>
                    <table style={{width:'100%', borderCollapse:'collapse'}}>
                        <thead><tr style={{background:'#f4f4f4'}}><th>Code/ID</th><th>Name</th><th style={{width:'100px'}}>Action</th></tr></thead>
                        <tbody>
                            {(tab === 'students' ? dataLists[selectedYear] : dataLists[tab]).map((item, i) => (
                                <tr key={i}>
                                    <td style={tdStyle}>{item.id}</td>
                                    <td style={tdStyle}>{item.name}</td>
                                    <td style={tdStyle}>
                                        <button onClick={() => handleDelete(item.id, tab === 'students' ? selectedYear : tab)} style={{background:'#dc3545', border:'none', color:'white', padding:'5px 10px', borderRadius:'4px', cursor:'pointer'}}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div style={{background:'white', padding:'20px', borderRadius:'10px', boxShadow:'0 2px 10px rgba(0,0,0,0.1)'}}>
                    <div style={{display:'flex', justifyContent:'space-between', marginBottom:'20px'}}>
                        <h3>Year-wise Attendance Logs</h3>
                        <select value={reportYear} onChange={(e)=>setReportYear(e.target.value)} style={{padding:'10px', borderRadius:'5px'}}>
                            <option value="all">All Years</option>
                            <option value="year1">1st Year</option>
                            <option value="year2">2nd Year</option>
                            <option value="year3">3rd Year</option>
                            <option value="year4">4th Year</option>
                        </select>
                    </div>
                    <table style={{width:'100%', borderCollapse:'collapse'}}>
                        <thead><tr style={{background:'#f4f4f4'}}><th>Date</th><th>Year</th><th>Reg No</th><th>Student</th><th>Status</th></tr></thead>
                        <tbody>
                            {filteredAttendance.slice().reverse().map((h, i) => (
                                <tr key={i}>
                                    <td style={tdStyle}>{h.date}</td>
                                    <td style={tdStyle}>{h.year?.toUpperCase()}</td>
                                    <td style={tdStyle}>{h.studentId}</td>
                                    <td style={tdStyle}>{h.studentName}</td>
                                    <td style={{...tdStyle, color: h.status === 'Present' ? 'green' : 'red', fontWeight:'bold'}}>{h.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

const tdStyle = { padding: '12px', borderBottom: '1px solid #eee' };