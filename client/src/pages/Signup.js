import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Signup(){
  const [name,setName]=useState(''); const [email,setEmail]=useState('');
  const [password,setPassword]=useState(''); const [course,setCourse]=useState('');
  const nav = useNavigate();

  const submit = async e => {
    e.preventDefault();
    const res = await fetch('/api/auth/signup', { method:'POST', body: JSON.stringify({ name, email, password, course }), headers:{'Content-Type':'application/json'}} );
    const data = await res.json();
    if (res.ok) {
      // after signup token returned
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', 'student');
      nav('/student');
    } else alert(data.message || 'Signup failed');
  };

  return (
    <div style={{maxWidth:500, margin:'40px auto'}}>
      <h2>Sign Up (Student)</h2>
      <form onSubmit={submit}>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required style={{display:'block',width:'100%',padding:8,marginBottom:8}}/>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required style={{display:'block',width:'100%',padding:8,marginBottom:8}}/>
        <input placeholder="Course (e.g. MERN Bootcamp)" value={course} onChange={e=>setCourse(e.target.value)} required style={{display:'block',width:'100%',padding:8,marginBottom:8}}/>
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required style={{display:'block',width:'100%',padding:8,marginBottom:8}}/>
        <button type="submit" style={{padding:'8px 12px'}}>Create account</button>
      </form>
    </div>
  );
}
