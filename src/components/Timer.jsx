// src/components/Timer.jsx
import React, { useState, useEffect } from 'react'

export default function Timer({ seconds = 10, onExpire }) {
  const [time, setTime] = useState(seconds)

  useEffect(() => {
    if (time <= 0) {
      onExpire?.()
      return
    }
    const interval = setInterval(() => setTime((t) => t - 1), 1000)
    return () => clearInterval(interval)
  }, [time, onExpire])

  return (
    <p className="text-sm text-gray-500 mt-2">
      Returning in: <strong>{time}s</strong>
    </p>
  )
}
