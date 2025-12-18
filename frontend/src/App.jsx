import React from 'react'
import Sidebar from './component/sidenav'
import { Route, Routes } from 'react-router-dom'
import Admin from './pages/admin'
import { Toaster } from "react-hot-toast";
import QuestionPage from './pages/questincreate';
import User from './pages/User';
import TakeExamPage from './pages/Take';


const App = () => {
  return (
    <div className='min-h-screen flex '>
      <Toaster position="top-center" />
      <Sidebar />

      <Routes>
        <Route path='/admin/dashboard' element={<Admin />} />
        <Route path="/exams/questions" element={<QuestionPage />} />
        <Route path="/user" element={<User />} />
        <Route path="/take/:examId" element={<TakeExamPage />} />


      </Routes>


    </div >
  )
}

export default App
