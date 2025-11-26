import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiBook, FiCornerDownLeft } from 'react-icons/fi'
import { UserContext } from '../context/UserContext'

export default function ChoicePage() {
  const nav = useNavigate()
  const { currentUser, borrows } = useContext(UserContext)

  // If user is not logged in yet, show a loading or redirect
  if (!currentUser) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-gray-500 text-lg">Loading user data...</p>
      </div>
    )
  }

  // Safely get the count of borrowed books
  const count = borrows?.[currentUser.id]?.filter(b => !b.returned).length || 0

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white w-full max-w-xl p-10 rounded-2xl shadow-lg border border-gray-200">
        <h2 className="text-2xl font-bold text-center text-[var(--crimson)] mb-8">
          Choose an Action
        </h2>

        <p className="text-center text-sm text-gray-600 mb-6">
          You currently have <strong>{count}</strong> borrowed book{count !== 1 ? 's' : ''}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* RETURN */}
          <div
            onClick={() => nav('/return')}
            className="group cursor-pointer bg-white border rounded-xl p-6 shadow-sm hover:shadow-lg hover:border-[var(--crimson)] transition-all duration-200 transform hover:-translate-y-1"
          >
            <div className="flex flex-col items-center text-center">
              <FiCornerDownLeft size={42} className="text-gray-500 group-hover:text-[var(--crimson)] transition" />
              <h3 className="mt-3 text-lg font-semibold text-gray-800">Return</h3>
              <p className="text-sm text-gray-500">Return previously borrowed books</p>
            </div>
          </div>

          {/* BORROW */}
          <div
            onClick={() => nav('/borrow')}
            className="group cursor-pointer bg-white border rounded-xl p-6 shadow-sm hover:shadow-lg hover:border-[var(--crimson)] transition-all duration-200 transform hover:-translate-y-1"
          >
            <div className="flex flex-col items-center text-center">
              <FiBook size={42} className="text-gray-500 group-hover:text-[var(--crimson)] transition" />
              <h3 className="mt-3 text-lg font-semibold text-gray-800">Borrow</h3>
              <p className="text-sm text-gray-500">Search and borrow books from the library</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}