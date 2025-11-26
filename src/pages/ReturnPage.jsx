import React, { useContext, useEffect, useState } from 'react'
import { UserContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'

export default function ReturnPage() {
  const { currentUser, borrows, markReturned } = useContext(UserContext)
  const navigate = useNavigate()
  const studentId = currentUser?.id
  const [msg, setMsg] = useState('')

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'student') {
      navigate('/')
    }
  }, [currentUser, navigate])

  const list = (borrows[studentId] || []).sort((a, b) =>
    a.returned === b.returned ? 0 : a.returned ? 1 : -1
  )

  const handleReturn = (bookId) => {
    markReturned(bookId)
    setMsg('✅ Book returned successfully')
    setTimeout(() => setMsg(''), 1500)
  }

  return (
    <div className="max-w-2xl mx-auto mt-12 bg-white p-8 rounded-xl shadow">
      <h2 className="text-2xl font-bold text-[var(--crimson)] text-center">Return Books</h2>

      <div className="mt-6 space-y-4">
        {list.length === 0 && (
          <p className="text-sm text-gray-500 text-center">You have no borrowed books.</p>
        )}

        {list.map((r) => (
          <div
            key={r.bookId}
            className={`p-4 border rounded-lg flex justify-between items-center ${
              r.returned ? 'opacity-50' : 'hover:shadow-md'
            } transition`}
          >
            <div>
              <div className="font-semibold text-lg">{r.title}</div>
              <div className="text-sm text-gray-600">ID: {r.bookId}</div>
              <div className="text-xs text-gray-500">
                Borrowed: {new Date(r.dateBorrowed).toLocaleString()}
              </div>
            </div>

            {!r.returned ? (
              <button
                onClick={() => handleReturn(r.bookId)}
                className="py-2 px-4 bg-[var(--crimson)] text-white rounded-lg hover:bg-red-700 transition"
              >
                Return
              </button>
            ) : (
              <span className="text-sm font-semibold text-green-600">Returned</span>
            )}
          </div>
        ))}
      </div>

      {msg && <p className="mt-4 text-center text-sm text-green-600">{msg}</p>}

      <button
        onClick={() => navigate('/choice')}
        className="block mt-6 mx-auto text-[var(--crimson)] hover:underline"
      >
        ← Back to menu
      </button>
    </div>
  )
}