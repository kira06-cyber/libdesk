// src/pages/SuccessPage.jsx
import React, { useEffect, useContext } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { UserContext } from '../context/UserContext'

export default function SuccessPage() {
  const { state } = useLocation()
  const id = state?.id
  const navigate = useNavigate()
  const { currentUser, logout } = useContext(UserContext)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentUser && currentUser.role === 'student') {
        logout?.()
      }
      navigate('/', { replace: true })
    }, 10000)

    return () => clearTimeout(timer)
  }, [currentUser, logout, navigate])

  return (
    <div className="max-w-md mx-auto mt-24 bg-white p-6 rounded shadow text-center">
      <h2 className="text-xl font-semibold text-[var(--crimson)]">You have successfully logged in</h2>
      <p className="mt-2">ID: <strong>{id}</strong></p>
      <p className="mt-3 text-sm text-gray-500">This screen will return to the login page in 10 seconds for the next student.</p>
    </div>
  )
}
