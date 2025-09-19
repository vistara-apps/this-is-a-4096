import { useApp } from '../context/AppContext'
import DashboardCard from '../components/DashboardCard'
import { BarChart3, TrendingUp, Heart, Clock } from 'lucide-react'

const Analytics = () => {
  const { analyticsData, likedTweets, scheduledLikes } = useApp()

  // Calculate metrics
  const totalLikes = likedTweets.length
  const weeklyLikes = analyticsData.slice(-7).reduce((sum, day) => sum + day.likesCount, 0)
  const avgDailyLikes = weeklyLikes / 7
  const topPerformingTweet = likedTweets.reduce((top, tweet) => 
    tweet.engagementMetrics.likes > (top?.engagementMetrics?.likes || 0) ? tweet : top, null
  )

  // Engagement trends
  const latestTrend = analyticsData[analyticsData.length - 1]?.engagementTrend || 0
  const previousTrend = analyticsData[analyticsData.length - 2]?.engagementTrend || 0
  const trendChange = latestTrend - previousTrend

  // Chart component (simplified for demo)
  const SimpleChart = ({ data }) => {
    const maxValue = Math.max(...data.map(d => d.likesCount))
    
    return (
      <div className="space-y-2">
        <div className="flex items-end space-x-1 h-32">
          {data.map((day, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div
                className="bg-primary rounded-t w-full min-h-[4px] transition-all duration-300"
                style={{ 
                  height: `${(day.likesCount / maxValue) * 100}%`,
                  minHeight: '4px'
                }}
              ></div>
              <span className="text-xs text-gray-500 mt-1">
                {new Date(day.date).getDate()}
              </span>
            </div>
          ))}
        </div>
        <div className="text-center text-sm text-gray-600">
          Daily likes over the past week
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-display text-gray-900 mb-2">Analytics Dashboard</h1>
        <p className="text-base leading-relaxed text-gray-600">
          Track your liking performance and engagement insights
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Total Likes Given"
          value={totalLikes}
          subtitle="All time"
          trend={12}
        />
        <DashboardCard
          title="Weekly Likes"
          value={weeklyLikes}
          subtitle="Past 7 days"
          trend={8}
        />
        <DashboardCard
          title="Avg Daily Likes"
          value={avgDailyLikes.toFixed(1)}
          subtitle="This week"
          trend={5}
        />
        <DashboardCard
          title="Engagement Rate"
          value={`${latestTrend.toFixed(1)}%`}
          subtitle="Current trend"
          trend={trendChange > 0 ? Math.abs(trendChange) : -Math.abs(trendChange)}
        />
      </div>

      {/* Charts and Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Likes Over Time Chart */}
        <DashboardCard title="Likes Over Time" variant="graph">
          <SimpleChart data={analyticsData} />
        </DashboardCard>

        {/* Engagement Insights */}
        <DashboardCard title="Engagement Insights" variant="graph">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-accent" />
                <span className="font-medium text-gray-900">Best Performing Day</span>
              </div>
              <span className="text-primary font-semibold">
                {analyticsData.reduce((best, day) => 
                  day.likesCount > best.likesCount ? day : best
                ).date}
              </span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <Heart className="w-5 h-5 text-red-500" />
                <span className="font-medium text-gray-900">Peak Engagement</span>
              </div>
              <span className="text-primary font-semibold">
                {Math.max(...analyticsData.map(d => d.engagementTrend)).toFixed(1)}%
              </span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-purple-500" />
                <span className="font-medium text-gray-900">Scheduled Pending</span>
              </div>
              <span className="text-primary font-semibold">
                {scheduledLikes.filter(s => s.status === 'pending').length}
              </span>
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Top Performing Tweets */}
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Top Performing Tweets</h2>
        
        <div className="space-y-4">
          {likedTweets
            .sort((a, b) => b.engagementMetrics.likes - a.engagementMetrics.likes)
            .slice(0, 3)
            .map((tweet, index) => (
              <div key={tweet.likedId} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                    index === 0 ? 'bg-yellow-500' :
                    index === 1 ? 'bg-gray-400' :
                    'bg-orange-500'
                  }`}>
                    {index + 1}
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {tweet.tweetContent}
                  </p>
                  <p className="text-sm text-gray-500">
                    {tweet.author} · {new Date(tweet.likedAt).toLocaleDateString()}
                  </p>
                </div>
                
                <div className="flex-shrink-0 text-right">
                  <p className="text-lg font-bold text-primary">
                    {tweet.engagementMetrics.likes.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-500">likes</p>
                </div>
              </div>
            ))}
        </div>
        
        {likedTweets.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <BarChart3 className="w-12 h-12 mx-auto mb-4" />
            <p>No liked tweets data available yet</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Analytics