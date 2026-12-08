import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Landingpage from './components/Landingpage';
import 'bootstrap-icons/font/bootstrap-icons.css'
import About from './components/About';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Signup from './components/Signup';
import { AuthProvider } from './components/context/AuthContext';
import StudentDashboard from './components/student/StudentDashboard';
import ProtectedRoute from './components/context/ProtectedRoute';
import StudentLayout from './components/student/StudentLayout';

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
