import { Heart, MessageCircle, Repeat2, ExternalLink } from 'lucide-react'

const TweetPreview = ({ tweet, variant = 'compact', onAction, actionLabel, actionIcon: ActionIcon }) => {
  const formatEngagement = (num) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  return (
    <div className="bg-surface rounded-lg p-4 shadow-card border border-gray-100 animate-fade-in">
      <div className="flex items-start space-x-3">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white text-sm font-semibold">
            {tweet.author.charAt(1).toUpperCase()}
          </span>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-2">
            <span className="font-semibold text-gray-900">{tweet.author}</span>
            <span className="text-gray-500 text-sm">·</span>
            <span className="text-gray-500 text-sm">
              {tweet.likedAt ? new Date(tweet.likedAt).toLocaleDateString() : 'Scheduled'}
            </span>
          </div>
          
          <p className="text-gray-900 text-base leading-relaxed mb-3">
            {tweet.tweetContent}
          </p>
          
          {tweet.engagementMetrics && (
            <div className="flex items-center space-x-6 text-gray-500 text-sm">
              <div className="flex items-center space-x-1">
                <MessageCircle className="w-4 h-4" />
                <span>{formatEngagement(tweet.engagementMetrics.replies)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Repeat2 className="w-4 h-4" />
                <span>{formatEngagement(tweet.engagementMetrics.retweets)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Heart className="w-4 h-4" />
                <span>{formatEngagement(tweet.engagementMetrics.likes)}</span>
              </div>
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-2 flex-shrink-0">
          {tweet.tweetUrl && (
            <a
              href={tweet.tweetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-500 hover:text-primary transition-colors duration-200"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          
          {onAction && (
            <button
              onClick={() => onAction(tweet)}
              className="flex items-center space-x-1 px-3 py-1 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary/90 transition-colors duration-200"
            >
              {ActionIcon && <ActionIcon className="w-4 h-4" />}
              <span>{actionLabel}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default TweetPreview