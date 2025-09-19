import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Users, Plus, TrendingUp, Search, Eye } from 'lucide-react'

const Competitors = () => {
  const { competitors, addCompetitor } = useApp()
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    targetHandle: '',
    trackedKeywords: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    addCompetitor({
      targetHandle: formData.targetHandle,
      trackedKeywords: formData.trackedKeywords.split(',').map(k => k.trim())
    })
    setFormData({ targetHandle: '', trackedKeywords: '' })
    setShowAddForm(false)
  }

  const mockInsights = [
    {
      handle: '@competitor1',
      insight: 'Increased activity by 45% in AI-related tweets',
      trend: 'up'
    },
    {
      handle: '@competitor2',
      insight: 'Most active during 2-4 PM EST',
      trend: 'neutral'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-display text-gray-900 mb-2">Competitor Tracking</h1>
        <p className="text-base leading-relaxed text-gray-600">
          Monitor competitor liking activity and trending content
        </p>
      </div>

      {/* Add Competitor Form */}
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Track New Competitor</h2>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center space-x-1 px-3 py-1 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary/90 transition-colors duration-200"
          >
            <Plus className="w-4 h-4" />
            <span>Add Competitor</span>
          </button>
        </div>

        {showAddForm && (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Twitter Handle
              </label>
              <input
                type="text"
                value={formData.targetHandle}
                onChange={(e) => setFormData(prev => ({ ...prev, targetHandle: e.target.value }))}
                placeholder="@username"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Keywords to Track
              </label>
              <input
                type="text"
                value={formData.trackedKeywords}
                onChange={(e) => setFormData(prev => ({ ...prev, trackedKeywords: e.target.value }))}
                placeholder="AI, startup, tech"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full bg-accent text-white py-2 px-4 rounded-md font-medium hover:bg-accent/90 transition-colors duration-200"
              >
                Start Tracking
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Competitor List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {competitors.map((competitor) => (
          <div key={competitor.trackId} className="bg-surface rounded-lg p-6 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">
                    {competitor.targetHandle.charAt(1).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{competitor.targetHandle}</h3>
                  <p className="text-sm text-gray-500">
                    Last updated: {new Date(competitor.lastFetch).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">{competitor.recentActivity}</p>
                <p className="text-sm text-gray-500">likes this week</p>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Tracked Keywords:</p>
              <div className="flex flex-wrap gap-2">
                {competitor.trackedKeywords.map((keyword, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex space-x-2">
              <button className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-200 transition-colors duration-200">
                <Eye className="w-4 h-4" />
                <span>View Details</span>
              </button>
              <button className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary/90 transition-colors duration-200">
                <Search className="w-4 h-4" />
                <span>Analyze</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Market Insights */}
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Market Insights</h2>
        
        <div className="space-y-4">
          {mockInsights.map((insight, index) => (
            <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <div className="flex-shrink-0">
                <TrendingUp className={`w-6 h-6 ${
                  insight.trend === 'up' ? 'text-accent' :
                  insight.trend === 'down' ? 'text-red-500' :
                  'text-gray-500'
                }`} />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">{insight.handle}</p>
                <p className="text-sm text-gray-600">{insight.insight}</p>
              </div>
            </div>
          ))}
        </div>
        
        {mockInsights.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Users className="w-12 h-12 mx-auto mb-4" />
            <p>Start tracking competitors to see insights here</p>
          </div>
        )}
      </div>

      {competitors.length === 0 && (
        <div className="bg-surface rounded-lg p-8 shadow-card text-center">
          <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Competitors Tracked</h3>
          <p className="text-gray-600 mb-6">
            Start tracking your competitors to gain valuable insights into their engagement strategies
          </p>
          <button
            onClick={() => setShowAddForm(true)}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors duration-200"
          >
            <Plus className="w-5 h-5" />
            <span>Track Your First Competitor</span>
          </button>
        </div>
      )}
    </div>
  )
}

export default Competitors