import React from 'react'
import { Routes, Route } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import SuccessPage from './pages/SuccessPage'
import AdminPage from './pages/AdminPage'
import BorrowPage from './pages/BorrowPage'
import ReturnPage from './pages/ReturnPage'
import ChoicePage from './pages/ChoicePage'
import { UserProvider } from './context/UserContext'


export default function App(){
return (
<UserProvider>
  <div className="min-h-screen bg-gray-50">
    <main className="container">
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/borrow" element={<BorrowPage />} />
        <Route path="/return" element={<ReturnPage />} />
        <Route path="/choice" element={<ChoicePage />} />
      </Routes>
    </main>
  </div>
</UserProvider>
)
}