// src/components/Button.jsx
import React from 'react'

export default function Button({ children, onClick, type = 'button', variant = 'primary', className = '' }) {
  const base = 'px-4 py-2 rounded font-medium transition text-center'
  const variants = {
    primary: 'bg-red-700 text-white hover:bg-red-800',
    outline: 'border border-red-700 text-red-700 hover:bg-red-50',
    subtle: 'text-red-700 hover:text-red-800'
  }

  return (
    <button type={type} onClick={onClick} className={`${base} ${variants[variant] || variants.primary} ${className}`}>
      {children}
    </button>
  )
}
