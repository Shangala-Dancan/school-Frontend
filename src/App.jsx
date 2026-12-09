import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Landingpage from './components/Landingpage';
import 'bootstrap-icons/font/bootstrap-icons.css'
import About from './components/About';
import Navbar from './components/Navbar';
import Signup from './components/auth/Signup';
import { AuthProvider } from './components/context/AuthContext';
import StudentDashboard from './components/student/StudentDashboard';
import ProtectedRoute from './components/context/ProtectedRoute';
import StudentLayout from './components/student/StudentLayout';
import Login from './components/auth/Login';

function App() {

  return (
      <BrowserRouter>
      <AuthProvider>
      <Navbar/>
      <Routes>
      <Route path="/student-dashboard"
       element={
        <ProtectedRoute allowedRoles={["student"]}>
          <StudentLayout/>
        </ProtectedRoute>
       }
      >
      <Route path="" element={<StudentDashboard/>}/>
      </Route>

        <Route path="/" element={<Landingpage/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
      </Routes>
      </AuthProvider>
      </BrowserRouter>
    
  )
}

export default App
