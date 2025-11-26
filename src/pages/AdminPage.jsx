// src/pages/AdminPage.jsx
import React, { useContext } from 'react'
import { UserContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'

export default function AdminPage() {
  const { sessions, borrows, logout } = useContext(UserContext)
  const navigate = useNavigate()

  return (
    <div className="max-w-4xl mx-auto mt-8 bg-white p-6 rounded shadow">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-[var(--crimson)]">Admin Dashboard</h1>
        <div>
          <button
            onClick={() => {
              logout()
              navigate('/')
            }}
            className="py-2 px-3 bg-[var(--crimson)] text-white rounded"
          >
            Logout
          </button>
        </div>
      </div>

      <section className="mt-6">
        <h2 className="font-semibold">Attendance Records</h2>
        <div className="mt-2 max-h-40 overflow-auto border rounded p-2">
          {Object.keys(sessions).length === 0 && <p className="text-sm text-gray-500">No attendance yet.</p>}
          {Object.entries(sessions).map(([sid, arr]) => (
            <div key={sid} className="py-1 border-b last:border-b-0">
              <strong>{sid}</strong>
              <div className="text-sm text-gray-600">{arr.slice(-5).map((t) => <div key={t}>{new Date(t).toLocaleString()}</div>)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="font-semibold">Borrow Transactions</h2>
        <div className="mt-2 max-h-40 overflow-auto border rounded p-2">
          {Object.keys(borrows).length === 0 && <p className="text-sm text-gray-500">No borrow records yet.</p>}
          {Object.entries(borrows).map(([sid, arr]) => (
            <div key={sid} className="py-1 border-b last:border-b-0">
              <strong>{sid}</strong>
              <div className="text-sm text-gray-600">
                {arr.map((r) => <div key={r.bookId}>{r.bookId} — {r.returned ? 'Returned' : 'Borrowed'} ({new Date(r.dateBorrowed).toLocaleString()})</div>)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
