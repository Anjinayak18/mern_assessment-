import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';

export default function StudentDashboard(){
  const { authFetch, logout } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({name:'', email:'', course:''});

  const load = async ()=>{
    const res = await authFetch('/api/students/me');
    const data = await res.json();
    if (!res.ok) return alert(data.message||'Error');
    setProfile(data);
    setForm({name:data.name, email:data.email, course:data.course});
  };

  useEffect(()=>{ load(); }, []);

  const save = async () => {
    const res = await authFetch('/api/students/me', { method:'PUT', body: JSON.stringify(form) });
    const data = await res.json();
    if (!res.ok) return alert(data.message||'Error saving');
    setProfile(data);
    setEditing(false);
  };

  if (!profile) return <div>Loading...</div>;
  return (
    <div style={{padding:20}}>
      <h2>Student Dashboard</h2>
      <button onClick={logout}>Logout</button>
      {!editing ? (
        <div style={{marginTop:20}}>
          <p><b>Name:</b> {profile.name}</p>
          <p><b>Email:</b> {profile.email}</p>
          <p><b>Course:</b> {profile.course}</p>
          <p><b>Enrolled:</b> {new Date(profile.enrollmentDate).toLocaleDateString()}</p>
          <button onClick={()=>setEditing(true)}>Edit Profile</button>
        </div>
      ) : (
        <div style={{marginTop:20}}>
          <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} style={{display:'block',width:'100%',padding:8,marginBottom:8}}/>
          <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} style={{display:'block',width:'100%',padding:8,marginBottom:8}}/>
          <input value={form.course} onChange={e=>setForm({...form,course:e.target.value})} style={{display:'block',width:'100%',padding:8,marginBottom:8}}/>
          <button onClick={save} style={{marginRight:8}}>Save</button>
          <button onClick={()=>setEditing(false)}>Cancel</button>
        </div>
      )}
    </div>
  );
}
