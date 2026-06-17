import { useEffect, useState } from 'react'

export default function App() {
  const [message, setMessage] = useState('Loading...')
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/hello')
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`)
        return res.json()
      })
      .then((data) => setMessage(data.message))
      .catch((err) => setError(err.message))
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-slate-100">
      <div className="rounded-xl border border-slate-700 bg-slate-800 px-10 py-8 shadow-lg text-center">
        <h1 className="text-2xl font-semibold mb-3">Demo App</h1>
        <p className="text-slate-300">
          {error ? `Error: ${error}` : message}
        </p>
      </div>
    </div>
  )
}
