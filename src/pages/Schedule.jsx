import { useState } from 'react'
import { useApp } from '../context/AppContext'
import TweetPreview from '../components/TweetPreview'
import ActionForm from '../components/ActionForm'
import SchedulePicker from '../components/SchedulePicker'
import { Calendar, Trash2, Clock } from 'lucide-react'

const Schedule = () => {
  const { scheduledLikes, addScheduledLike, removeScheduledLike } = useApp()
  const [selectedTweet, setSelectedTweet] = useState(null)
  const [showSchedulePicker, setShowSchedulePicker] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleAddTweet = async (formData) => {
    setIsLoading(true)
    
    // Simulate API call to fetch tweet data
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock tweet data extraction from URL
    const mockTweet = {
      tweetUrl: formData.tweetUrl,
      tweetContent: 'This is a sample tweet content extracted from the URL...',
      author: '@sampleuser',
      tweetId: Date.now().toString()
    }
    
    setSelectedTweet(mockTweet)
    setShowSchedulePicker(true)
    setIsLoading(false)
  }

  const handleSchedule = (scheduledTime) => {
    if (selectedTweet) {
      addScheduledLike({
        ...selectedTweet,
        scheduledTime
      })
      setSelectedTweet(null)
      setShowSchedulePicker(false)
    }
  }

  const handleCancelSchedule = () => {
    setSelectedTweet(null)
    setShowSchedulePicker(false)
  }

  const handleRemoveSchedule = (tweet) => {
    removeScheduledLike(tweet.scheduleId)
  }

  const formatScheduledTime = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleString()
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-display text-gray-900 mb-2">Schedule Likes</h1>
        <p className="text-base leading-relaxed text-gray-600">
          Schedule tweets to be liked at optimal times for maximum engagement
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Add New Schedule Form */}
        <div className="lg:col-span-1">
          {!showSchedulePicker ? (
            <ActionForm
              variant="schedule"
              onSubmit={handleAddTweet}
              isLoading={isLoading}
            />
          ) : (
            <SchedulePicker
              onSchedule={handleSchedule}
              onCancel={handleCancelSchedule}
            />
          )}
          
          {selectedTweet && !showSchedulePicker && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Tweet Preview</h3>
              <TweetPreview
                tweet={selectedTweet}
                variant="compact"
              />
            </div>
          )}
        </div>

        {/* Scheduled Likes List */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Scheduled Likes ({scheduledLikes.length})
            </h2>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Calendar className="w-4 h-4" />
              <span>Next execution in 2 hours</span>
            </div>
          </div>

          <div className="space-y-4">
            {scheduledLikes.length > 0 ? (
              scheduledLikes.map((tweet) => (
                <div key={tweet.scheduleId} className="bg-surface rounded-lg p-4 shadow-card">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2 text-sm">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="text-gray-600">
                        Scheduled for: {formatScheduledTime(tweet.scheduledTime)}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        tweet.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        tweet.status === 'completed' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {tweet.status}
                      </span>
                    </div>
                    <button
                      onClick={() => handleRemoveSchedule(tweet)}
                      className="p-1 text-gray-400 hover:text-red-500 transition-colors duration-200"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <TweetPreview
                    tweet={tweet}
                    variant="compact"
                  />
                </div>
              ))
            ) : (
              <div className="bg-surface rounded-lg p-8 shadow-card text-center">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Scheduled Likes</h3>
                <p className="text-gray-600 mb-4">
                  Start scheduling tweets to be liked at optimal times
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Schedule