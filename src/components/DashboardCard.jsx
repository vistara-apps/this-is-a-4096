import { TrendingUp, TrendingDown } from 'lucide-react'

const DashboardCard = ({ title, value, subtitle, trend, variant = 'stats', children, className = '' }) => {
  const getTrendIcon = () => {
    if (!trend) return null
    return trend > 0 ? (
      <TrendingUp className="w-4 h-4 text-accent" />
    ) : (
      <TrendingDown className="w-4 h-4 text-red-500" />
    )
  }

  const getTrendColor = () => {
    if (!trend) return ''
    return trend > 0 ? 'text-accent' : 'text-red-500'
  }

  if (variant === 'graph') {
    return (
      <div className={`bg-surface rounded-lg p-6 shadow-card animate-slide-up ${className}`}>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
        {children}
      </div>
    )
  }

  return (
    <div className={`bg-surface rounded-lg p-6 shadow-card animate-slide-up ${className}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {subtitle && (
            <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
          )}
        </div>
        {trend !== undefined && (
          <div className={`flex items-center space-x-1 ${getTrendColor()}`}>
            {getTrendIcon()}
            <span className="text-sm font-medium">
              {Math.abs(trend)}%
            </span>
          </div>
        )}
      </div>
      {children}
    </div>
  )
}

export default DashboardCard