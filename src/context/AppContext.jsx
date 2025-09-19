import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: '1',
    xUsername: '@johndoe',
    subscriptionTier: 'pro',
    isAuthenticated: true
  })

  const [scheduledLikes, setScheduledLikes] = useState([
    {
      scheduleId: '1',
      tweetUrl: 'https://twitter.com/elonmusk/status/123456789',
      scheduledTime: new Date(Date.now() + 86400000).toISOString(),
      status: 'pending',
      tweetContent: 'Just launched another rocket! 🚀',
      author: '@elonmusk'
    },
    {
      scheduleId: '2',
      tweetUrl: 'https://twitter.com/openai/status/987654321',
      scheduledTime: new Date(Date.now() + 172800000).toISOString(),
      status: 'pending',
      tweetContent: 'Introducing our latest AI model with improved capabilities',
      author: '@openai'
    }
  ])

  const [likedTweets, setLikedTweets] = useState([
    {
      likedId: '1',
      tweetId: '111',
      tweetUrl: 'https://twitter.com/twitter/status/111',
      likedAt: new Date(Date.now() - 86400000).toISOString(),
      engagementMetrics: { likes: 1250, retweets: 340, replies: 89 },
      tweetContent: 'Twitter is now X! 🐦➡️❌',
      author: '@twitter'
    },
    {
      likedId: '2',
      tweetId: '222',
      tweetUrl: 'https://twitter.com/vercel/status/222',
      likedAt: new Date(Date.now() - 172800000).toISOString(),
      engagementMetrics: { likes: 890, retweets: 156, replies: 43 },
      tweetContent: 'Ship faster with our new deployment features',
      author: '@vercel'
    }
  ])

  const [analyticsData, setAnalyticsData] = useState([
    { date: '2024-01-01', likesCount: 12, engagementTrend: 8.5 },
    { date: '2024-01-02', likesCount: 18, engagementTrend: 12.3 },
    { date: '2024-01-03', likesCount: 15, engagementTrend: 9.7 },
    { date: '2024-01-04', likesCount: 22, engagementTrend: 15.1 },
    { date: '2024-01-05', likesCount: 25, engagementTrend: 18.9 },
    { date: '2024-01-06', likesCount: 19, engagementTrend: 14.2 },
    { date: '2024-01-07', likesCount: 28, engagementTrend: 21.5 }
  ])

  const [competitors, setCompetitors] = useState([
    {
      trackId: '1',
      targetHandle: '@competitor1',
      trackedKeywords: ['AI', 'machine learning'],
      lastFetch: new Date().toISOString(),
      recentActivity: 45
    },
    {
      trackId: '2',
      targetHandle: '@competitor2',
      trackedKeywords: ['startup', 'tech'],
      lastFetch: new Date().toISOString(),
      recentActivity: 32
    }
  ])

  const addScheduledLike = (tweetData) => {
    const newSchedule = {
      scheduleId: Date.now().toString(),
      ...tweetData,
      status: 'pending'
    }
    setScheduledLikes(prev => [...prev, newSchedule])
  }

  const removeScheduledLike = (scheduleId) => {
    setScheduledLikes(prev => prev.filter(like => like.scheduleId !== scheduleId))
  }

  const addLikedTweet = (tweetData) => {
    const newLike = {
      likedId: Date.now().toString(),
      likedAt: new Date().toISOString(),
      engagementMetrics: { likes: 0, retweets: 0, replies: 0 },
      ...tweetData
    }
    setLikedTweets(prev => [...prev, newLike])
  }

  const addCompetitor = (competitorData) => {
    const newCompetitor = {
      trackId: Date.now().toString(),
      lastFetch: new Date().toISOString(),
      recentActivity: 0,
      ...competitorData
    }
    setCompetitors(prev => [...prev, newCompetitor])
  }

  const value = {
    user,
    scheduledLikes,
    likedTweets,
    analyticsData,
    competitors,
    addScheduledLike,
    removeScheduledLike,
    addLikedTweet,
    addCompetitor,
    setUser,
    setScheduledLikes,
    setLikedTweets,
    setAnalyticsData,
    setCompetitors
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}