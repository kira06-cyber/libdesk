// src/context/UserProvider.jsx
import React, { useState } from 'react';
import { UserContext } from './UserContextCore';

const ADMIN_ID = 'admin123';

export default function UserProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [sessions, setSessions] = useState({});
  const [borrows, setBorrows] = useState({});

  const studentIdPattern = /^[0-9]{4}-[0-9]{5}$/;
  // -------------------------
  // LOGIN
  // -------------------------
  const login = (id) => {
  const isReturning = sessions[id] && sessions[id].length > 0

  // ADMIN
  if (id === ADMIN_ID) {
    setCurrentUser({ id, role: 'admin' })
    return { ok: true, isAdmin: true }
  }

  if (!studentIdPattern.test(id)) {
    return { ok: false, error: 'Invalid student ID format' }
  }

  // SAVE LOGIN
  setSessions(prev => ({
    ...prev,
    [id]: [...(prev[id] || []), Date.now()]
  }))

  setCurrentUser({ id, role: 'student' })
  return { ok: true, isAdmin: false, returning: isReturning }
}

  // -------------------------
  // LOGOUT
  // -------------------------
  const logout = () => setCurrentUser(null);

  // -------------------------
  // BORROW BOOK
  // -------------------------
  const addBorrowedBook = (book) => {
    if (!currentUser || currentUser.role !== 'student') return;

    const sid = currentUser.id;
    

    setBorrows((prev) => ({
      ...prev,
      [sid]: [
        ...(prev[sid] || []),
        {
          bookId: book.id,
          title: book.title,
          dateBorrowed: Date.now(),
          returned: false,
        },
      ],
    }));
  };

  // -------------------------
  // RETURN BOOK
  // -------------------------
  const markReturned = (bookId) => {
    if (!currentUser || currentUser.role !== 'student') return;

    const sid = currentUser.id;

    setBorrows((prev) => {
      const list = prev[sid] || [];
      return {
        ...prev,
        [sid]: list.map((b) =>
          b.bookId === bookId ? { ...b, returned: true } : b
        ),
      };
    });
  };

  return (
    <UserContext.Provider
      value={{
        currentUser,
        sessions,
        borrows,
        login,
        logout,
        addBorrowedBook,
        markReturned,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}