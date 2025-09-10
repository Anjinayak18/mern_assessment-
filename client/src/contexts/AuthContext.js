import React, { createContext, useEffect, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({children})=>{
  const [token, setToken] = useState(()=> localStorage.getItem('token') || null);
  const [role, setRole] = useState(()=> localStorage.getItem('role') || null);

  useEffect(()=> {
    if(token) {
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      setRole(null);
    }
  }, [token, role]);

  const login = ({token, role}) => { setToken(token); setRole(role); };
  const logout = ()=> { setToken(null); setRole(null); };

  const authFetch = (url, opts={})=>{
    return fetch(url, {
      ...opts,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      }
    });
  };

  return <AuthContext.Provider value={{ token, role, login, logout, authFetch }}>{children}</AuthContext.Provider>;
};
