// src/pages/LoginPage.jsx
import React, { useState, useContext, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserContext } from '../context/UserContext'

export default function LoginPage() {
  const [id, setId] = useState('')
  const [error, setError] = useState('')
const { login, currentUser, sessions } = useContext(UserContext)
  const navigate = useNavigate()
  const inputRef = useRef()

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

 const handleSubmit = (e) => {
  e.preventDefault();
  setError('');

  const val = id.trim();
  if (!val) {
    setError('Please enter ID');
    return;
  }

  const studentPattern = /^[0-9]{4}-[0-9]{5}$/;
  const adminPattern = /^admin\d*$/;

  if (!studentPattern.test(val) && !adminPattern.test(val)) {
    setError('Invalid ID format. Example: 2024-00000');
    return;
  }

  // ✅ CALL LOGIN
  const res = login(val);
  if (!res || !res.ok) {
    setError(res?.error || 'Login failed');
    return;
  }
// ✅ ADMIN
if (res.isAdmin) {
  navigate('/admin')
  return
}

// ✅ RETURNING STUDENT
if (res.returning) {
  navigate('/choice')
  return
}

// ✅ FIRST TIME
navigate('/success', { state: { id: val } })
}

  return (
    <div className="max-w-md mx-auto mt-24 bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold text-[var(--crimson)] mb-4">Library Student Desk</h1>

      <form onSubmit={handleSubmit} className="space-y-3">
        <label className="block">
          <span className="text-sm">Student ID number</span>
          <input
            ref={inputRef}
            value={id}
            onChange={(e) => setId(e.target.value)}
            className={`mt-1 block w-full p-2 rounded border ${error ? 'border-red-500' : ''}`}
            placeholder="2024-04442"
          />
        </label>

        {error ? (
          <p className="text-red-600 text-sm">{error}</p>
        ) : (
          <p className="text-gray-500 text-sm">Enter your Student ID (ex: 2024-01110)</p>
        )}

        <button className="w-full py-2 bg-[var(--crimson)] text-white rounded">Submit</button>
      </form>

      {currentUser && currentUser.role === 'student' && (
        <div className="mt-6 p-4 border rounded bg-gray-50">
          <p className="text-sm">
            Active student: <strong>{currentUser.id}</strong>
          </p>

          <div className="mt-3 flex gap-2">
            <button onClick={() => navigate('/borrow')} className="flex-1 py-2 bg-[var(--crimson)] text-white rounded">
              Borrow a Book
            </button>

            <button onClick={() => navigate('/return')} className="flex-1 py-2 border border-[var(--crimson)] rounded">
              Return a Book
            </button>
          </div>
        </div>
      )}
    </div>
  )
}