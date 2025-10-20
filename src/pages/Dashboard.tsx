import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { mockApi } from '../api/mockApi'

export default function Dashboard() {
  const navigate = useNavigate()
  const [showProfileDropdown, setShowProfileDropdown] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [notifications] = useState([
    { id: 1, message: 'New student registration pending', type: 'warning', time: '5 min ago' },
    { id: 2, message: 'Inventory low: Rice stock alert', type: 'alert', time: '10 min ago' },
    { id: 3, message: 'Payment received from John Doe', type: 'success', time: '1 hour ago' }
  ])

  // Fetch data
  const { data: students = [], isLoading: studentsLoading } = useQuery<any[]>(['students'], () => mockApi.getStudents())
  const { data: inventory = [], isLoading: inventoryLoading } = useQuery<any[]>(['inventory'], () => mockApi.getInventory())
  const { data: staff = [], isLoading: staffLoading } = useQuery<any[]>(['staff'], () => mockApi.getStaff())

  // Mock user profile data
  const userProfile = {
    name: 'Admin User',
    email: 'admin@messmanagement.com',
    role: 'Administrator',
    avatar: '👨‍💼',
    lastLogin: '2024-01-15 14:30'
  }

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    {
      title: 'Total Students',
      value: studentsLoading ? '...' : students.length,
      icon: 'fa-user-graduate',
      color: 'from-blue-500 to-cyan-500',
      change: '+12%',
      trend: 'up',
      description: 'Active enrollments'
    },
    {
      title: 'Inventory Items',
      value: inventoryLoading ? '...' : inventory.length,
      icon: 'fa-boxes-stacked',
      color: 'from-amber-500 to-orange-500',
      change: '+5%',
      trend: 'up',
      description: 'In stock items'
    },
    {
      title: 'Staff Members',
      value: staffLoading ? '...' : staff.length,
      icon: 'fa-users',
      color: 'from-emerald-500 to-teal-500',
      change: '+2%',
      trend: 'up',
      description: 'Active staff'
    },
    {
      title: 'Monthly Revenue',
      value: '₹84,500',
      icon: 'fa-indian-rupee-sign',
      color: 'from-purple-500 to-pink-500',
      change: '+18%',
      trend: 'up',
      description: 'Current month'
    }
  ]

  const mainCards = [
    { 
      title: 'Mess bill', 
      description: 'Manage student records, attendance, and billing',
      icon: 'fa-user-graduate',
      path: '/Mess',
      color: 'from-blue-500 via-blue-600 to-cyan-500',
      tasks: 3,
      progress: 75
    },
    { 
      title: 'Staff & Salary', 
      description: 'Handle staff management and salary processing',
      icon: 'fa-users',
      path: '/staff',
      color: 'from-emerald-500 via-emerald-600 to-teal-500',
      tasks: 2,
      progress: 60
    },
    { 
      title: 'Inventory Control', 
      description: 'Track and manage inventory items',
      icon: 'fa-boxes-stacked',
      path: '/inventory',
      color: 'from-amber-500 via-amber-600 to-orange-500',
      tasks: 5,
      progress: 45
    },
    { 
      title: 'Financial Management', 
      description: 'Process payments and generate reports',
      icon: 'fa-chart-line',
      path: '/payments',
      color: 'from-purple-500 via-purple-600 to-pink-500',
      tasks: 1,
      progress: 90
    }
  ]

  // UPDATED QUICK ACTIONS - Removed Reports and added All Students
  const quickActions = [
    { title: 'Add Student', icon: 'fa-user-plus', action: () => navigate('/students/add'), color: 'from-blue-500 to-cyan-500' },
    { title: 'All Students', icon: 'fa-users-viewfinder', action: () => navigate('/students'), color: 'from-indigo-500 to-purple-500' },
    { title: 'Manage Staff', icon: 'fa-users-gear', action: () => navigate('/staff'), color: 'from-emerald-500 to-teal-500' },
    { title: 'Inventory', icon: 'fa-warehouse', action: () => navigate('/inventory'), color: 'from-amber-500 to-orange-500' },
    { title: 'Payments', icon: 'fa-credit-card', action: () => navigate('/payments'), color: 'from-green-500 to-emerald-500' },
    { title: 'Menu Planning', icon: 'fa-utensils', action: () => navigate('/menu'), color: 'from-red-500 to-pink-500' }
  ]

  const recentActivities = [
    { user: 'John Doe', action: 'made payment', time: '2 min ago', type: 'payment' },
    { user: 'Sarah Wilson', action: 'updated profile', time: '15 min ago', type: 'profile' },
    { user: 'Chef Raj', action: 'added new menu', time: '1 hour ago', type: 'menu' },
    { user: 'Inventory Manager', action: 'restocked items', time: '2 hours ago', type: 'inventory' }
  ]

  return (
    <div className="min-h-screen bg-gradient-flow-dark p-6">
      
      {/* Header with Time */}
      <header className="flex justify-between items-start mb-8 relative z-10">
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-4">
            <div className="logo text-5xl bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              <i className="fa-solid fa-utensils"></i>
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-amber-100 bg-clip-text text-transparent">
                Mess Management System
              </h1>
              <p className="text-white/80 mt-2 text-lg">
                Welcome back, <span className="font-semibold text-amber-200">{userProfile.name}</span> 👋
              </p>
            </div>
          </div>
          
          {/* Time and Date Display */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 inline-block">
            <div className="text-2xl font-mono font-bold text-white">
              {currentTime.toLocaleTimeString()}
            </div>
            <div className="text-white/70 text-sm">
              {currentTime.toLocaleDateString('en-IN', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
          </div>
        </div>
        
        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            className="flex items-center space-x-4 bg-white/20 backdrop-blur-lg rounded-2xl p-4 shadow-2xl hover:shadow-xl transition-all duration-300 border border-white/30 text-white group"
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                {userProfile.avatar}
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
            </div>
            <div className="text-left hidden lg:block">
              <div className="font-semibold text-lg">
                {userProfile.name}
              </div>
              <div className="text-sm text-white/80">
                {userProfile.role}
              </div>
            </div>
            <i className={`fa-solid fa-chevron-down text-white/60 transition-transform duration-300 ${showProfileDropdown ? 'rotate-180' : ''}`} />
          </button>

          {showProfileDropdown && (
            <div className="absolute right-0 mt-3 w-80 bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/30 py-3 z-50">
              <div className="px-5 py-4 border-b border-white/20">
                <div className="font-semibold text-white text-lg">{userProfile.name}</div>
                <div className="text-sm text-gray-400">{userProfile.email}</div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="px-2 py-1 bg-blue-900/30 text-blue-300 rounded-full text-xs font-medium">
                    {userProfile.role}
                  </div>
                </div>
              </div>
              
              <button className="w-full px-5 py-3 text-left hover:bg-gray-800/80 transition-all duration-200 text-gray-300 flex items-center gap-3">
                <i className="fa-solid fa-user text-gray-400 w-5" />
                My Profile
              </button>
              
              <button className="w-full px-5 py-3 text-left hover:bg-gray-800/80 transition-all duration-200 text-gray-300 flex items-center gap-3">
                <i className="fa-solid fa-cog text-gray-400 w-5" />
                Settings
              </button>
              
              <div className="px-5 py-3 border-t border-white/20 text-xs text-gray-500">
                Last login: {userProfile.lastLogin}
              </div>
              
              <button className="w-full px-5 py-3 text-left text-red-400 hover:bg-red-900/20 transition-all duration-200 border-t border-white/20 flex items-center gap-3">
                <i className="fa-solid fa-right-from-bracket w-5" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div 
            key={index}
            className="group bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl hover:shadow-2xl transition-all duration-500 border border-white/20 hover:border-white/40 hover:scale-105"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <p className="text-sm font-medium text-white/70 mb-2 uppercase tracking-wide">
                  {stat.title}
                </p>
                <p className="text-4xl font-bold text-white mb-2">
                  {stat.value}
                </p>
                <p className="text-white/60 text-sm mb-3">
                  {stat.description}
                </p>
                <div className={`flex items-center gap-2 text-sm font-medium ${stat.trend === 'up' ? 'text-green-300' : 'text-red-300'}`}>
                  <div className={`w-8 h-8 rounded-full ${stat.trend === 'up' ? 'bg-green-500/20' : 'bg-red-500/20'} flex items-center justify-center`}>
                    <i className={`fa-solid fa-${stat.trend === 'up' ? 'arrow-up' : 'arrow-down'} text-xs`} />
                  </div>
                  {stat.change} from last month
                </div>
              </div>
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <i className={`fa-solid ${stat.icon} text-xl`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Column - Quick Actions and Recent Activity */}
        <div className="xl:col-span-2 space-y-8">
          {/* Quick Actions */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-amber-100 bg-clip-text text-transparent">
                Quick Actions
              </h2>
              <div className="text-white/60 text-sm">
                Frequently used
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.action}
                  className={`group bg-gradient-to-br ${action.color} rounded-2xl p-4 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 backdrop-blur-sm border border-white/20 text-left`}
                >
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                    <i className={`fa-solid ${action.icon} text-lg`} />
                  </div>
                  <span className="text-sm font-semibold">{action.title}</span>
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center mt-2 group-hover:bg-white/30 transition-colors duration-300">
                    <i className="fa-solid fa-arrow-right text-xs" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Main Features Grid */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20 shadow-2xl">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-amber-100 bg-clip-text text-transparent mb-6">
              Main Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mainCards.map((card, index) => (
                <button
                  key={index}
                  onClick={() => navigate(card.path)}
                  className="group bg-white/5 backdrop-blur-sm rounded-2xl p-5 text-left border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all duration-500 hover:scale-105"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white shadow-lg`}>
                      <i className={`fa-solid ${card.icon} text-lg`} />
                    </div>
                    <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1">
                      <span className="text-white/70 text-sm">{card.tasks} tasks</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
                  <p className="text-white/60 text-sm mb-4">{card.description}</p>
                  
                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-white/60 mb-2">
                      <span>Progress</span>
                      <span>{card.progress}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full bg-gradient-to-r ${card.color}`}
                        style={{ width: `${card.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-white/50 text-sm">Explore →</span>
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
                      <i className="fa-solid fa-arrow-right text-xs text-white/70" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Recent Activity and Notifications */}
        <div className="space-y-8">
          {/* Recent Activity */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20 shadow-2xl">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-amber-100 bg-clip-text text-transparent mb-6">
              Recent Activity
            </h2>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 group">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    activity.type === 'payment' ? 'bg-green-500/20 text-green-300' :
                    activity.type === 'profile' ? 'bg-blue-500/20 text-blue-300' :
                    activity.type === 'menu' ? 'bg-amber-500/20 text-amber-300' :
                    'bg-purple-500/20 text-purple-300'
                  }`}>
                    <i className={`fa-solid ${
                      activity.type === 'payment' ? 'fa-credit-card' :
                      activity.type === 'profile' ? 'fa-user' :
                      activity.type === 'menu' ? 'fa-utensils' :
                      'fa-box'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <div className="text-white font-medium">{activity.user}</div>
                    <div className="text-white/60 text-sm">{activity.action}</div>
                  </div>
                  <div className="text-white/40 text-xs">{activity.time}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-amber-100 bg-clip-text text-transparent">
                Notifications
              </h2>
              <span className="bg-red-500 text-white text-xs rounded-full px-2 py-1">3 new</span>
            </div>
            <div className="space-y-4">
              {notifications.map((notification) => (
                <div key={notification.id} className={`p-4 rounded-xl bg-white/5 border-l-4 ${
                  notification.type === 'warning' ? 'border-yellow-400' :
                  notification.type === 'alert' ? 'border-red-400' :
                  'border-green-400'
                } hover:bg-white/10 transition-all duration-300 group`}>
                  <div className="flex items-start gap-3">
                    <i className={`fa-solid ${
                      notification.type === 'warning' ? 'fa-exclamation-triangle text-yellow-400' :
                      notification.type === 'alert' ? 'fa-bell text-red-400' :
                      'fa-check-circle text-green-400'
                    } mt-1`} />
                    <div className="flex-1">
                      <div className="text-white font-medium">{notification.message}</div>
                      <div className="text-white/50 text-sm mt-1">{notification.time}</div>
                    </div>
                    <i className="fa-solid fa-chevron-right text-white/40 group-hover:text-white/60 transition-colors duration-300" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .bg-gradient-flow-dark {
          background: linear-gradient(135deg, 
            #0f0c29 0%, 
            #302b63 25%, 
            #24243e 50%, 
            #2c3e50 75%, 
            #3498db 100%);
          background-size: 400% 400%;
          animation: gradientFlow 20s ease infinite;
        }
        
        @keyframes gradientFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .logo {
          filter: drop-shadow(0 4px 8px rgba(0,0,0,0.2));
        }
        
        /* Smooth scrolling and selection */
        * {
          scroll-behavior: smooth;
        }
        
        ::selection {
          background: rgba(255,255,255,0.2);
          color: white;
        }
      `}</style>
    </div>
  )
}