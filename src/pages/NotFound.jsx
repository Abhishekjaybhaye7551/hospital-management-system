import React from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'

/**
 * NotFound (404) Page
 */
const NotFound = () => {
  const navigate = useNavigate()

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-sky-500 to-teal-500 p-4">
      <div className="text-center">
        <AlertCircle className="w-24 h-24 mx-auto text-white mb-4 opacity-80" />
        <h1 className="text-6xl font-bold text-white mb-2">404</h1>
        <p className="text-2xl font-semibold text-white mb-4">
          Page Not Found
        </p>
        <p className="text-white text-opacity-90 mb-8 max-w-md">
          The page you're looking for doesn't exist. It might have been moved or deleted.
        </p>
        <button
          onClick={() => navigate('/')}
          className="bg-white text-sky-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  )
}

export default NotFound
