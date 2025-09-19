import { useApp } from '../context/AppContext'
import DashboardCard from '../components/DashboardCard'
import TweetPreview from '../components/TweetPreview'
import { Heart, Calendar, Zap, TrendingUp } from 'lucide-react'

const Dashboard = () => {
  const { scheduledLikes, likedTweets, analyticsData, user } = useApp()

  // Calculate stats
  const totalScheduled = scheduledLikes.length
  const totalLiked = likedTweets.length
  const recentLikes = analyticsData.slice(-7).reduce((sum, day) => sum + day.likesCount, 0)
  const avgEngagement = analyticsData.slice(-7).reduce((sum, day) => sum + day.engagementTrend, 0) / 7

  // Recent activity
  const recentScheduled = scheduledLikes.slice(0, 2)
  const recentLikedTweets = likedTweets.slice(-2)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-display text-gray-900 mb-2">Welcome back, {user.xUsername}</h1>
        <p className="text-base leading-relaxed text-gray-600">
          Manage your Twitter engagement with smart automation
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Scheduled Likes"
          value={totalScheduled}
          subtitle="Pending execution"
          trend={12}
        />
        <DashboardCard
          title="Total Liked"
          value={totalLiked}
          subtitle="All time"
          trend={8}
        />
        <DashboardCard
          title="This Week"
          value={recentLikes}
          subtitle="Likes given"
          trend={15}
        />
        <DashboardCard
          title="Avg Engagement"
          value={`${avgEngagement.toFixed(1)}%`}
          subtitle="Weekly average"
          trend={5}
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface rounded-lg p-6 shadow-card text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-6 h-6 text-primary" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Schedule Likes</h3>
          <p className="text-sm text-gray-600 mb-4">Plan your engagement for optimal times</p>
          <a
            href="/schedule"
            className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary/90 transition-colors duration-200"
          >
            Get Started
          </a>
        </div>

        <div className="bg-surface rounded-lg p-6 shadow-card text-center">
          <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Zap className="w-6 h-6 text-accent" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Bulk Like</h3>
          <p className="text-sm text-gray-600 mb-4">Like multiple tweets based on criteria</p>
          <a
            href="/bulk-like"
            className="inline-flex items-center px-4 py-2 bg-accent text-white rounded-md text-sm font-medium hover:bg-accent/90 transition-colors duration-200"
          >
            Start Bulk
          </a>
        </div>

        <div className="bg-surface rounded-lg p-6 shadow-card text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">View Analytics</h3>
          <p className="text-sm text-gray-600 mb-4">Track your engagement performance</p>
          <a
            href="/analytics"
            className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-md text-sm font-medium hover:bg-purple-700 transition-colors duration-200"
          >
            View Data
          </a>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Scheduled Likes */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Scheduled Likes</h2>
          <div className="space-y-4">
            {recentScheduled.length > 0 ? (
              recentScheduled.map((tweet) => (
                <TweetPreview
                  key={tweet.scheduleId}
                  tweet={tweet}
                  variant="compact"
                />
              ))
            ) : (
              <div className="bg-surface rounded-lg p-6 shadow-card text-center text-gray-500">
                No scheduled likes yet. <a href="/schedule" className="text-primary hover:underline">Schedule some!</a>
              </div>
            )}
          </div>
        </div>

        {/* Recent Liked Tweets */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recently Liked</h2>
          <div className="space-y-4">
            {recentLikedTweets.length > 0 ? (
              recentLikedTweets.map((tweet) => (
                <TweetPreview
                  key={tweet.likedId}
                  tweet={tweet}
                  variant="compact"
                />
              ))
            ) : (
              <div className="bg-surface rounded-lg p-6 shadow-card text-center text-gray-500">
                No recent likes. <a href="/bulk-like" className="text-primary hover:underline">Start liking!</a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard