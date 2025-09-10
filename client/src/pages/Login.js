import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const submit = async e => {
    e.preventDefault();
    const res = await fetch('/api/auth/login', { method:'POST', body: JSON.stringify({email,password}), headers:{'Content-Type':'application/json'} });
    const data = await res.json();
    if (res.ok) {
      login({ token: data.token, role: data.role });
      if (data.role === 'admin') nav('/admin');
      else nav('/student');
    } else alert(data.message || 'Login failed');
  };

  return (
    <div style={{maxWidth:400, margin:'40px auto'}}>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required style={{display:'block',width:'100%',padding:8,marginBottom:8}}/>
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required style={{display:'block',width:'100%',padding:8,marginBottom:8}}/>
        <button type="submit" style={{padding:'8px 12px'}}>Login</button>
      </form>
      <p>New? <Link to="/signup">Sign up</Link></p>
    </div>
  );
}
