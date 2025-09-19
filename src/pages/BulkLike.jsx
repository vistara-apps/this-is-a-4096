import { useState } from 'react'
import { useApp } from '../context/AppContext'
import ActionForm from '../components/ActionForm'
import TweetPreview from '../components/TweetPreview'
import { Zap, Search, CheckCircle, AlertCircle } from 'lucide-react'

const BulkLike = () => {
  const { addLikedTweet } = useApp()
  const [isSearching, setIsSearching] = useState(false)
  const [searchResults, setSearchResults] = useState([])
  const [isLiking, setIsLiking] = useState(false)
  const [likingProgress, setLikingProgress] = useState(0)
  const [completedLikes, setCompletedLikes] = useState([])

  // Mock search results
  const mockResults = [
    {
      tweetId: '1',
      tweetContent: 'Exciting news about the future of AI and machine learning! The possibilities are endless. 🤖',
      author: '@techguru',
      tweetUrl: 'https://twitter.com/techguru/status/1',
      engagementMetrics: { likes: 1250, retweets: 340, replies: 89 }
    },
    {
      tweetId: '2',
      tweetContent: 'Just launched our new startup focused on sustainable technology. Looking for feedback! 🌱',
      author: '@greentech',
      tweetUrl: 'https://twitter.com/greentech/status/2',
      engagementMetrics: { likes: 890, retweets: 200, replies: 65 }
    },
    {
      tweetId: '3',
      tweetContent: 'Innovation happens when we combine creativity with cutting-edge technology #innovation #tech',
      author: '@innovator',
      tweetUrl: 'https://twitter.com/innovator/status/3',
      engagementMetrics: { likes: 567, retweets: 123, replies: 34 }
    },
    {
      tweetId: '4',
      tweetContent: 'Building the future, one line of code at a time. Developers are the architects of tomorrow.',
      author: '@codemaster',
      tweetUrl: 'https://twitter.com/codemaster/status/4',
      engagementMetrics: { likes: 2100, retweets: 450, replies: 112 }
    }
  ]

  const handleBulkSearch = async (formData) => {
    setIsSearching(true)
    setSearchResults([])
    
    // Simulate API search
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Filter mock results based on criteria
    let filteredResults = mockResults
    
    if (formData.keywords) {
      const keywords = formData.keywords.toLowerCase().split(',').map(k => k.trim())
      filteredResults = filteredResults.filter(tweet =>
        keywords.some(keyword => tweet.tweetContent.toLowerCase().includes(keyword))
      )
    }
    
    setSearchResults(filteredResults.slice(0, formData.maxLikes))
    setIsSearching(false)
  }

  const handleBulkLike = async () => {
    setIsLiking(true)
    setLikingProgress(0)
    setCompletedLikes([])
    
    for (let i = 0; i < searchResults.length; i++) {
      // Simulate liking each tweet
      await new Promise(resolve => setTimeout(resolve, 800))
      
      const tweet = searchResults[i]
      addLikedTweet(tweet)
      setCompletedLikes(prev => [...prev, tweet.tweetId])
      setLikingProgress(((i + 1) / searchResults.length) * 100)
    }
    
    setIsLiking(false)
  }

  const isCompleted = completedLikes.length === searchResults.length && searchResults.length > 0

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-display text-gray-900 mb-2">Bulk Like</h1>
        <p className="text-base leading-relaxed text-gray-600">
          Like multiple tweets based on keywords, hashtags, or user criteria
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Search Form */}
        <div className="lg:col-span-1">
          <ActionForm
            variant="bulkLike"
            onSubmit={handleBulkSearch}
            isLoading={isSearching}
          />
          
          {/* Progress Indicator */}
          {isLiking && (
            <div className="mt-6 bg-surface rounded-lg p-4 shadow-card">
              <div className="flex items-center space-x-2 mb-2">
                <Zap className="w-5 h-5 text-accent animate-pulse" />
                <span className="font-medium text-gray-900">Liking in progress...</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-accent h-2 rounded-full transition-all duration-300"
                  style={{ width: `${likingProgress}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                {Math.round(likingProgress)}% complete ({completedLikes.length}/{searchResults.length})
              </p>
            </div>
          )}
          
          {/* Completion Status */}
          {isCompleted && (
            <div className="mt-6 bg-surface rounded-lg p-4 shadow-card">
              <div className="flex items-center space-x-2 text-accent">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">Bulk liking completed!</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                Successfully liked {completedLikes.length} tweets
              </p>
            </div>
          )}
        </div>

        {/* Search Results */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Search Results ({searchResults.length})
            </h2>
            {searchResults.length > 0 && !isLiking && !isCompleted && (
              <button
                onClick={handleBulkLike}
                className="flex items-center space-x-2 px-4 py-2 bg-accent text-white rounded-md font-medium hover:bg-accent/90 transition-colors duration-200"
              >
                <Zap className="w-4 h-4" />
                <span>Like All ({searchResults.length})</span>
              </button>
            )}
          </div>

          <div className="space-y-4">
            {isSearching ? (
              <div className="bg-surface rounded-lg p-8 shadow-card text-center">
                <Search className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Searching for tweets...</h3>
                <p className="text-gray-600">
                  Finding tweets that match your criteria
                </p>
              </div>
            ) : searchResults.length > 0 ? (
              searchResults.map((tweet) => (
                <div key={tweet.tweetId} className="relative">
                  <TweetPreview
                    tweet={tweet}
                    variant="compact"
                  />
                  {completedLikes.includes(tweet.tweetId) && (
                    <div className="absolute top-2 right-2 bg-accent text-white p-1 rounded-full">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="bg-surface rounded-lg p-8 shadow-card text-center">
                <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Results Yet</h3>
                <p className="text-gray-600 mb-4">
                  Configure your search criteria and find tweets to like in bulk
                </p>
                <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                  <AlertCircle className="w-4 h-4" />
                  <span>Tip: Use specific keywords for better results</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default BulkLike