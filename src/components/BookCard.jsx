// src/components/BookCard.jsx
import React from 'react'
import Button from './Button'

export default function BookCard({ book, showBorrow = true, showReturn = false, onBorrow, onReturn }) {
  return (
    <div className={`p-4 border rounded shadow-sm bg-white ${book.returned ? 'opacity-50' : ''}`}>
      <h3 className="text-lg font-semibold">{book.title || book.bookId}</h3>
      {book.author && <p className="text-sm text-gray-600">{book.author}</p>}
      {book.isbn && <p className="text-xs mt-1">ISBN: {book.isbn}</p>}
      {book.dateBorrowed && <p className="text-xs mt-1">Borrowed: {new Date(book.dateBorrowed).toLocaleString()}</p>}

      <div className="mt-3 flex gap-2">
        {showBorrow && (
          <Button variant="primary" onClick={onBorrow}>
            Borrow
          </Button>
        )}

        {showReturn &&
          (book.returned ? (
            <span className="text-gray-500 text-sm">Returned</span>
          ) : (
            <Button variant="primary" onClick={onReturn}>
              Return
            </Button>
          ))}
      </div>
    </div>
  )
}
