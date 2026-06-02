import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'

/**
 * StatsCard Component
 * Displays individual statistics with icon and value
 */
export const StatsCard = ({ icon: Icon, title, value, change, changeType = 'increase', bgColor = 'bg-blue-50 dark:bg-blue-900' }) => {
  return (
    <div className="card card-hover p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
          {change && (
            <p className={`text-xs mt-2 ${changeType === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
              {changeType === 'increase' ? '↑' : '↓'} {change}% from last month
            </p>
          )}
        </div>
        {Icon && (
          <div className={`${bgColor} p-3 rounded-lg`}>
            <Icon className="w-6 h-6 text-blue-600 dark:text-blue-300" />
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * Chart Components
 */
export const SimpleBarChart = ({ data, title }) => {
  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="month" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1f2937', 
              border: 'none', 
              borderRadius: '8px',
              color: '#fff'
            }}
          />
          <Legend />
          <Bar dataKey="admissions" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export const RevenueLineChart = ({ data, title }) => {
  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="month" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1f2937', 
              border: 'none', 
              borderRadius: '8px',
              color: '#fff'
            }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="revenue" 
            stroke="#14b8a6" 
            strokeWidth={2}
            dot={{ fill: '#14b8a6', r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export const AppointmentPieChart = ({ data, title }) => {
  const colors = ['#10b981', '#f59e0b', '#ef4444']

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ status, count }) => `${status}: ${count}`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="count"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1f2937', 
              border: 'none', 
              borderRadius: '8px',
              color: '#fff'
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

/**
 * Loading Skeleton Components
 */
export const TableSkeleton = ({ rows = 5 }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-10 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
      ))}
    </div>
  )
}

export const CardSkeleton = ({ count = 4 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card p-6">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-4 animate-pulse w-3/4" />
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-3" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-1/2" />
        </div>
      ))}
    </div>
  )
}

/**
 * Status Badge Component
 */
export const StatusBadge = ({ status }) => {
  const statusConfig = {
    'Active': 'badge-success',
    'Inactive': 'badge-danger',
    'Pending': 'badge-warning',
    'Completed': 'badge-success',
    'Scheduled': 'badge-info',
    'Cancelled': 'badge-danger',
    'Paid': 'badge-success',
    'Overdue': 'badge-danger',
    'In Stock': 'badge-success',
    'Low Stock': 'badge-warning',
    'Out of Stock': 'badge-danger',
    'Available': 'badge-success',
    'Occupied': 'badge-info',
    'In Progress': 'badge-warning',
  }

  const badgeClass = statusConfig[status] || 'badge-info'

  return <span className={`badge ${badgeClass}`}>{status}</span>
}

/**
 * Modal Component
 */
export const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  if (!isOpen) return null

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className={`card ${sizeClasses[size]} p-6 animate-slideIn`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            ✕
          </button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  )
}

/**
 * Table Component
 */
export const DataTable = ({ columns, data, onEdit, onDelete, loading = false }) => {
  if (loading) return <TableSkeleton />

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700">
            {columns.map((column) => (
              <th key={column.key} className="table-header">
                {column.label}
              </th>
            ))}
            {(onEdit || onDelete) && <th className="table-header">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
              {columns.map((column) => (
                <td key={column.key} className="table-cell">
                  {row[column.key]}
                </td>
              ))}
              {(onEdit || onDelete) && (
                <td className="table-cell flex gap-2">
                  {onEdit && (
                    <button
                      onClick={() => onEdit(row)}
                      className="text-blue-600 hover:text-blue-700 dark:hover:text-blue-400 font-medium text-sm"
                    >
                      Edit
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => onDelete(row.id)}
                      className="text-red-600 hover:text-red-700 dark:hover:text-red-400 font-medium text-sm"
                    >
                      Delete
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/**
 * Toast Notification (using react-hot-toast)
 */
export const showToast = {
  success: (message) => {
    // Implementation handled by react-hot-toast in App.jsx
  },
  error: (message) => {
    // Implementation handled by react-hot-toast in App.jsx
  },
  info: (message) => {
    // Implementation handled by react-hot-toast in App.jsx
  },
}
