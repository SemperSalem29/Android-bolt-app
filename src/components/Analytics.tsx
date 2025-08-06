import React from 'react';
import { TrendingUp, TrendingDown, Users, ShoppingCart, Wrench, DollarSign } from 'lucide-react';

export const Analytics: React.FC = () => {
  const metrics = [
    {
      title: 'Daily Diagnostics',
      value: '127',
      change: '+12%',
      trend: 'up',
      icon: Wrench,
      color: 'blue'
    },
    {
      title: 'Parts Sold',
      value: '$3,247',
      change: '+8%',
      trend: 'up',
      icon: ShoppingCart,
      color: 'green'
    },
    {
      title: 'Customer Satisfaction',
      value: '94%',
      change: '+2%',
      trend: 'up',
      icon: Users,
      color: 'purple'
    },
    {
      title: 'Revenue',
      value: '$8,421',
      change: '-3%',
      trend: 'down',
      icon: DollarSign,
      color: 'red'
    }
  ];

  const topIssues = [
    { issue: 'Engine Misfire (P0300)', count: 23, percentage: 18 },
    { issue: 'Brake System Issues', count: 19, percentage: 15 },
    { issue: 'Oil Change Service', count: 15, percentage: 12 },
    { issue: 'Battery Problems', count: 12, percentage: 9 },
    { issue: 'Air Filter Replacement', count: 8, percentage: 6 }
  ];

  const popularParts = [
    { part: 'NGK Spark Plugs', sold: 45, revenue: '$675' },
    { part: 'Duralast Battery', sold: 28, revenue: '$2,240' },
    { part: 'Valvoline Oil', sold: 67, revenue: '$1,340' },
    { part: 'STP Air Filter', sold: 22, revenue: '$286' },
    { part: 'Brake Pads', sold: 18, revenue: '$900' }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-50 text-blue-600',
      green: 'bg-green-50 text-green-600',
      purple: 'bg-purple-50 text-purple-600',
      red: 'bg-red-50 text-red-600'
    };
    return colors[color as keyof typeof colors] || 'bg-gray-50 text-gray-600';
  };

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown;
          
          return (
            <div key={index} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-full ${getColorClasses(metric.color)}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className={`flex items-center space-x-1 ${
                  metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  <TrendIcon className="h-4 w-4" />
                  <span className="text-sm font-medium">{metric.change}</span>
                </div>
              </div>
              <div className="mt-4">
                <div className="text-2xl font-bold text-gray-900">{metric.value}</div>
                <div className="text-sm text-gray-600">{metric.title}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Issues */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Most Common Issues</h3>
          <div className="space-y-4">
            {topIssues.map((issue, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-900">{issue.issue}</span>
                    <span className="text-sm text-gray-600">{issue.count} cases</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${issue.percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Parts */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Selling Parts</h3>
          <div className="space-y-4">
            {popularParts.map((part, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">{part.part}</div>
                  <div className="text-sm text-gray-600">{part.sold} units sold</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">{part.revenue}</div>
                  <div className="text-sm text-gray-600">Revenue</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly Performance Chart Placeholder */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Performance</h3>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <div className="text-center text-gray-500">
            <TrendingUp className="h-12 w-12 mx-auto mb-4" />
            <p>Chart visualization would be implemented here</p>
            <p className="text-sm">Shows diagnostic trends, sales data, and customer metrics</p>
          </div>
        </div>
      </div>
    </div>
  );
};