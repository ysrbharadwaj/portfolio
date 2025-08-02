import React, { useState, useEffect } from 'react'

export default function App() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 transition-all">
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="mb-6 px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 dark:bg-white dark:text-black dark:hover:bg-gray-300"
      >
        Toggle {darkMode ? 'Light' : 'Dark'} Mode
      </button>
      <h1 className="text-4xl font-bold">Sri Rama Bharadwaj</h1>
      <p className="text-lg mt-2">Welcome to my minimal portfolio</p>
    </div>
  )
}
