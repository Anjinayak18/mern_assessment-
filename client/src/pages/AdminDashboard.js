import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';

export default function AdminDashboard(){
  const { authFetch, logout } = useContext(AuthContext);
  const [students, setStudents] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const load = async (p=1) => {
    const res = await authFetch(`/api/admin/students?page=${p}&limit=${limit}`);
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'Error');
    setStudents(data.students);
    setPage(data.page);
  };

  useEffect(()=>{ load(1); }, []);

  const remove = async id => {
    if (!window.confirm('Delete student?')) return;
    const res = await authFetch(`/api/admin/students/${id}`, { method:'DELETE' });
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'Error');
    load(page);
  };

  return (
    <div style={{padding:20}}>
      <h2>Admin Dashboard</h2>
      <button onClick={logout}>Logout</button>
      <table border="1" cellPadding="8" style={{marginTop:20, width:'100%', borderCollapse:'collapse'}}>
        <thead><tr><th>Name</th><th>Email</th><th>Course</th><th>Enrollment</th><th>Actions</th></tr></thead>
        <tbody>
          {students.map(s => (
            <tr key={s._id}>
              <td>{s.name}</td><td>{s.email}</td><td>{s.course}</td><td>{new Date(s.enrollmentDate).toLocaleDateString()}</td>
              <td><button onClick={()=>remove(s._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{marginTop:10}}>
        <button onClick={()=>load(Math.max(1,page-1))}>Prev</button>
        <span style={{margin:'0 8px'}}>Page {page}</span>
        <button onClick={()=>load(page+1)}>Next</button>
      </div>
    </div>
  );
}
