import React from 'react';
import { Card } from '../components/UI/Card';
import { Building2, Users, Image as ImageIcon, Newspaper, Mail, Info} from 'lucide-react';
import { useData } from '../context/DataContext';

const Dashboard = () => {
  const { dashboardStats, recentActivities } = useData();

  const statItems = [
    { title: 'Total Projects', value: dashboardStats.projects, icon: Building2, color: 'bg-blue-500', bgColor: 'bg-blue-500/10' },
    { title: 'Team Members', value: dashboardStats.users, icon: Users, color: 'bg-green-500', bgColor: 'bg-green-500/10' },
    { title: 'Media Files', value: dashboardStats.media, icon: ImageIcon, color: 'bg-purple-500', bgColor: 'bg-purple-500/10' },
    { title: 'Blog Posts', value: dashboardStats.blogPosts, icon: Newspaper, color: 'bg-orange-500', bgColor: 'bg-orange-500/10' },
    { title: 'Contact Inquiries', value: dashboardStats.contacts, icon: Mail, color: 'bg-red-500', bgColor: 'bg-red-500/10' },
    { title: 'About Content', value: dashboardStats.aboutContent, icon: Info, color: 'bg-indigo-500', bgColor: 'bg-indigo-500/10' },
  ];

  const formatTimeAgo = (timestamp) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
  };

  const getActivityColor = (color) => {
    switch (color) {
      case 'green': return 'bg-green-500';
      case 'blue': return 'bg-blue-500';
      case 'yellow': return 'bg-yellow-500';
      case 'red': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Welcome to your Real Estate Admin Panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statItems.map((stat, index) => (
          <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">{stat.title}</p>
                <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color} shadow-lg`}>
                <stat.icon className="text-white" size={24} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <Card className="hover:shadow-lg transition-all duration-300">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            Recent Activities
          </h3>
          <div className="space-y-3">
            {recentActivities.length > 0 ? (
              recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-gray-800 rounded-lg hover:bg-gray-700/50 transition-colors">
                  <div className={`w-2 h-2 ${getActivityColor(activity.color)} rounded-full`}></div>
                  <div className="flex-1">
                    <p className="text-white text-sm font-medium">{activity.message}</p>
                    <p className="text-gray-400 text-xs mt-1">{formatTimeAgo(activity.timestamp)}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Info className="text-gray-400" size={24} />
                </div>
                <p className="text-gray-400 font-medium">No recent activities</p>
                <p className="text-gray-500 text-sm mt-1">Start adding content to see activities here</p>
              </div>
            )}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="hover:shadow-lg transition-all duration-300">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            Quick Actions
          </h3>
          <div className="space-y-3">
            <button 
              onClick={() => window.location.href = '/projects'} 
              className="w-full p-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 flex items-center justify-center gap-2 font-medium"
            >
              <Building2 size={18} />
              Add New Project
            </button>
            <button 
              onClick={() => window.location.href = '/blog'} 
              className="w-full p-4 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 flex items-center justify-center gap-2 font-medium"
            >
              <Newspaper size={18} />
              Create Blog Post
            </button>
            <button 
              onClick={() => window.location.href = '/media'} 
              className="w-full p-4 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 flex items-center justify-center gap-2 font-medium"
            >
              <ImageIcon size={18} />
              Upload Media
            </button>
            <button 
              onClick={() => window.location.href = '/contacts'} 
              className="w-full p-4 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 flex items-center justify-center gap-2 font-medium"
            >
              <Mail size={18} />
              View Contacts
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard; 