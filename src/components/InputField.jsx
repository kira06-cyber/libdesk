// src/components/InputField.jsx
import React from 'react'

export default function InputField({
  label,
  value,
  onChange,
  placeholder = '',
  type = 'text',
  error = '',
  autoFocus = false
}) {
  return (
    <div className="mb-3">
      {label && <label className="block text-sm font-medium">{label}</label>}
      <input
        type={type}
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`mt-1 w-full p-2 border rounded ${error ? 'border-red-500' : 'border-gray-300'}`}
      />
      {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
    </div>
  )
}
