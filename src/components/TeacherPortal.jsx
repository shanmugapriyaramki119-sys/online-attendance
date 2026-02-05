import React, { useState, useEffect } from 'react';

export default function TeacherPortal({ user }) {
    const [tab, setTab] = useState('mark'); 
    const [selectedYear, setSelectedYear] = useState('year1'); 
    const [students, setStudents] = useState([]);
    const [attendance, setAttendance] = useState({});
    const [history, setHistory] = useState([]);

    const loadData = () => {
        
        const data = JSON.parse(localStorage.getItem(selectedYear) || '[]');
        setStudents(data);
        
        
        const allAttendance = JSON.parse(localStorage.getItem('attendance') || '[]');
        
        const teacherHistory = allAttendance.filter(r => r.markedBy === user.name);
        setHistory(teacherHistory);
    };

    useEffect(() => { loadData(); }, [selectedYear, tab]);

    const submitAttendance = () => {
        if (students.length === 0) return alert("No students to mark!");

        const records = students.map(s => ({
            studentId: s.id,
            studentName: s.name,
            year: selectedYear,
            date: new Date().toLocaleDateString(),
            status: attendance[s.id] || 'Absent',
            markedBy: user.name
        }));

        const current = JSON.parse(localStorage.getItem('attendance') || '[]');
        localStorage.setItem('attendance', JSON.stringify([...current, ...records]));
        
        alert("Attendance Submitted successfully!");
        setAttendance({});
        setTab('history'); 
    };

    return (
        <div style={{ padding: '20px' }}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <h2>Faculty: {user.name}</h2>
                <div>
                    <button onClick={() => setTab('mark')} style={tab === 'mark' ? activeBtn : inactiveBtn}>Mark Attendance</button>
                    <button onClick={() => setTab('history')} style={tab === 'history' ? activeBtn : inactiveBtn}>View History</button>
                </div>
            </div>

            <hr style={{margin:'20px 0', opacity:'0.2'}}/>

            {tab === 'mark' ? (
                <div style={{background:'white', padding:'20px', borderRadius:'10px', boxShadow:'0 2px 10px rgba(0,0,0,0.1)'}}>
                    <label>Select Year: </label>
                    <select value={selectedYear} onChange={(e)=>setSelectedYear(e.target.value)} style={{padding:'8px', marginBottom:'20px'}}>
                        <option value="year1">1st Year</option><option value="year2">2nd Year</option>
                        <option value="year3">3rd Year</option><option value="year4">4th Year</option>
                    </select>

                    <table style={{width:'100%', borderCollapse:'collapse'}}>
                        <thead><tr style={{background:'#f4f4f4'}}><th>ID</th><th>Name</th><th>Status</th></tr></thead>
                        <tbody>
                            {students.map(s => (
                                <tr key={s.id}>
                                    <td style={tdStyle}>{s.id}</td>
                                    <td style={tdStyle}>{s.name}</td>
                                    <td style={tdStyle}>
                                        <button onClick={()=>setAttendance({...attendance, [s.id]:'Present'})} style={{background: attendance[s.id]==='Present'?'#28a745':'#ddd', color:'white', border:'none', padding:'5px 10px', marginRight:'5px', borderRadius:'4px'}}>P</button>
                                        <button onClick={()=>setAttendance({...attendance, [s.id]:'Absent'})} style={{background: attendance[s.id]==='Absent'?'#dc3545':'#ddd', color:'white', border:'none', padding:'5px 10px', borderRadius:'4px'}}>A</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <button onClick={submitAttendance} style={{width:'100%', marginTop:'20px', padding:'12px', background:'#1a73e8', color:'white', border:'none', borderRadius:'6px', fontWeight:'bold'}}>Submit Attendance</button>
                </div>
            ) : (
                <div style={{background:'white', padding:'20px', borderRadius:'10px'}}>
                    <h3>Your Attendance Logs</h3>
                    <table style={{width:'100%', borderCollapse:'collapse'}}>
                        <thead><tr style={{background:'#f4f4f4'}}><th>Date</th><th>Year</th><th>Student</th><th>Status</th></tr></thead>
                        <tbody>
                            {history.slice().reverse().map((h, i) => (
                                <tr key={i}>
                                    <td style={tdStyle}>{h.date}</td>
                                    <td style={tdStyle}>{h.year.toUpperCase()}</td>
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

const activeBtn = { padding: '10px 20px', background: '#1a73e8', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginLeft:'5px' };
const inactiveBtn = { padding: '10px 20px', background: '#eee', color: 'black', border: 'none', borderRadius: '5px', cursor: 'pointer', marginLeft:'5px' };
const tdStyle = { padding: '12px', borderBottom: '1px solid #eee' };