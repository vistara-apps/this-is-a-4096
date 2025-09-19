import { useState } from 'react'
import { Search, Hash, User, Zap } from 'lucide-react'

const ActionForm = ({ variant = 'schedule', onSubmit, isLoading = false }) => {
  const [formData, setFormData] = useState({
    tweetUrl: '',
    keywords: '',
    hashtags: '',
    userMentions: '',
    maxLikes: 10
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  if (variant === 'schedule') {
    return (
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Tweet to Schedule</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tweet URL
            </label>
            <input
              type="url"
              value={formData.tweetUrl}
              onChange={(e) => handleInputChange('tweetUrl', e.target.value)}
              placeholder="https://twitter.com/username/status/..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-white py-2 px-4 rounded-md font-medium hover:bg-primary/90 transition-colors duration-200 disabled:opacity-50"
          >
            {isLoading ? 'Adding...' : 'Add to Schedule'}
          </button>
        </form>
      </div>
    )
  }

  if (variant === 'bulkLike') {
    return (
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          <Zap className="w-5 h-5 inline mr-2" />
          Bulk Like Setup
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Search className="w-4 h-4 inline mr-1" />
              Keywords (comma-separated)
            </label>
            <input
              type="text"
              value={formData.keywords}
              onChange={(e) => handleInputChange('keywords', e.target.value)}
              placeholder="AI, machine learning, technology"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Hash className="w-4 h-4 inline mr-1" />
              Hashtags (comma-separated)
            </label>
            <input
              type="text"
              value={formData.hashtags}
              onChange={(e) => handleInputChange('hashtags', e.target.value)}
              placeholder="#tech, #startup, #innovation"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <User className="w-4 h-4 inline mr-1" />
              User Mentions (comma-separated)
            </label>
            <input
              type="text"
              value={formData.userMentions}
              onChange={(e) => handleInputChange('userMentions', e.target.value)}
              placeholder="@elonmusk, @openai, @vercel"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Maximum Likes
            </label>
            <input
              type="number"
              value={formData.maxLikes}
              onChange={(e) => handleInputChange('maxLikes', parseInt(e.target.value))}
              min="1"
              max="100"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-accent text-white py-2 px-4 rounded-md font-medium hover:bg-accent/90 transition-colors duration-200 disabled:opacity-50"
          >
            {isLoading ? 'Processing...' : 'Start Bulk Liking'}
          </button>
        </form>
      </div>
    )
  }

  return null
}

export default ActionForm