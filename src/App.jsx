import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import NavBar from './components/NavBar'
import Dashboard from './pages/Dashboard'
import Schedule from './pages/Schedule'
import BulkLike from './pages/BulkLike'
import Analytics from './pages/Analytics'
import Competitors from './pages/Competitors'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <NavBar />
        <main className="container max-w-6xl mx-auto px-4 py-lg">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/bulk-like" element={<BulkLike />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/competitors" element={<Competitors />} />
          </Routes>
        </main>
      </div>
    </AppProvider>
  )
}

export default App