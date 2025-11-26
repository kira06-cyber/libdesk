import React, { useState, useEffect, useContext } from 'react'
import { UserContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'

export default function BorrowPage() {
  const [books, setBooks] = useState([])
  const [query, setQuery] = useState('')
  const [message, setMessage] = useState('')
  const [results, setResults] = useState([])

  const { addBorrowedBook, currentUser, borrows } = useContext(UserContext)
  const navigate = useNavigate()

  useEffect(() => {
    fetch('/books.json')
      .then((r) => r.json())
      .then((data) => setBooks(data))
      .catch(() => setBooks([]))
  }, [])

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'student') {
      navigate('/')
    }
  }, [currentUser, navigate])

  const doSearch = () => {
    setMessage('')
    const q = query.trim().toLowerCase()

    if (!q) {
      setMessage('Please enter a search term')
      return
    }

    const found = books.filter(
      (b) =>
        (b.title || '').toLowerCase().includes(q) ||
        (b.author || '').toLowerCase().includes(q) ||
        (b.isbn || '').toLowerCase().includes(q)
    )

    if (found.length === 0) {
      setMessage('Book not found. Please try again.')
      setResults([])
      return
    }

    setResults(found)
  }

  const doBorrow = (book) => {
    const res = addBorrowedBook(book)

    if (!res?.ok) {
      setMessage('You already borrowed this book!')
      return
    }

    setMessage('Book added to your account!')
    setTimeout(() => navigate('/choice'), 1200)
  }

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-xl shadow">
      <h2 className="text-2xl font-bold text-[var(--crimson)] text-center mb-6">Borrow a Book</h2>

      <div className="flex gap-2">
        <input
          className="flex-1 p-2 border rounded-lg"
          placeholder="Search by title, author or ISBN"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          className="px-5 py-2 bg-[var(--crimson)] text-white rounded-lg hover:bg-red-700 transition"
          onClick={doSearch}
        >
          Search
        </button>
      </div>

      {message && <p className="text-sm text-red-600 mt-3">{message}</p>}

      <div className="mt-4 space-y-3">
        {results.length === 0 && (
          <p className="text-sm text-gray-500">No results yet.</p>
        )}

        {results.map((b) => {
          const already =
            borrows[currentUser.id]?.some(
              (x) => x.bookId === b.id && !x.returned
            )

          return (
            <div
              key={b.id}
              className="p-4 border rounded-lg flex justify-between items-center hover:shadow-md transition"
            >
              <div>
                <div className="font-semibold text-lg">{b.title}</div>
                <div className="text-sm text-gray-600">{b.author}</div>
              </div>

              {already ? (
                <button
                  className="py-2 px-4 bg-gray-300 text-gray-600 rounded-lg cursor-not-allowed"
                  disabled
                >
                  Already Borrowed
                </button>
              ) : (
                <button
                  onClick={() => doBorrow(b)}
                  className="py-2 px-4 bg-[var(--crimson)] text-white rounded-lg hover:bg-red-700 transition"
                >
                  Borrow
                </button>
              )}
            </div>
          )
        })}
      </div>

      <button
        onClick={() => navigate('/choice')}
        className="block mt-6 mx-auto text-[var(--crimson)] hover:underline"
      >
        ← Back to menu
      </button>
    </div>
  )
}