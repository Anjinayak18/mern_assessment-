import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import { AuthContext } from './contexts/AuthContext';

const Protected = ({children, allowedRoles})=>{
  const { token, role } = useContext(AuthContext);
  if(!token) return <Navigate to="/login" replace />;
  if(allowedRoles && !allowedRoles.includes(role)) return <Navigate to="/login" replace />;
  return children;
};

export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/admin" element={<Protected allowedRoles={['admin']}><AdminDashboard/></Protected>} />
        <Route path="/student" element={<Protected allowedRoles={['student']}><StudentDashboard/></Protected>} />
        <Route path="*" element={<Navigate to="/login" replace/>} />
      </Routes>
    </BrowserRouter>
  );
}
