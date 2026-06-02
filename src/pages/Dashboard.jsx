import React, { useState } from 'react'
import { Users, Stethoscope, Calendar, Bed, TrendingUp, DollarSign, Activity, AlertCircle } from 'lucide-react'
import {
  StatsCard,
  SimpleBarChart,
  RevenueLineChart,
  AppointmentPieChart,
  DataTable,
  CardSkeleton,
} from '../components/common'
import { mockDashboardStats, mockChartData, mockAppointments } from '../data/mockData'

/**
 * Dashboard Page
 */
const Dashboard = () => {
  const [loading] = useState(false)

  const appointmentColumns = [
    { key: 'patientName', label: 'Patient' },
    { key: 'doctorName', label: 'Doctor' },
    { key: 'date', label: 'Date' },
    { key: 'time', label: 'Time' },
    { key: 'status', label: 'Status' },
  ]

  const recentAppointments = mockAppointments.slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Welcome back! Here's your hospital overview.
        </p>
      </div>

      {/* Stats Cards */}
      {loading ? (
        <CardSkeleton count={4} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            icon={Users}
            title="Total Patients"
            value={mockDashboardStats.totalPatients}
            change={12.5}
            bgColor="bg-blue-100 dark:bg-blue-900"
          />
          <StatsCard
            icon={Stethoscope}
            title="Total Doctors"
            value={mockDashboardStats.totalDoctors}
            change={5.2}
            bgColor="bg-green-100 dark:bg-green-900"
          />
          <StatsCard
            icon={Calendar}
            title="Appointments Today"
            value={mockDashboardStats.appointmentsToday}
            change={8.3}
            changeType="increase"
            bgColor="bg-purple-100 dark:bg-purple-900"
          />
          <StatsCard
            icon={Bed}
            title="Available Beds"
            value={mockDashboardStats.availableBeds}
            change={-3.1}
            changeType="decrease"
            bgColor="bg-teal-100 dark:bg-teal-900"
          />
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SimpleBarChart
          data={mockChartData.admissions}
          title="Patient Admissions Trend"
        />
        <RevenueLineChart
          data={mockChartData.revenue}
          title="Revenue Overview"
        />
      </div>

      {/* More Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Today's Revenue</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                ${mockDashboardStats.revenue.today.toLocaleString()}
              </p>
            </div>
            <div className="bg-green-100 dark:bg-green-900 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600 dark:text-green-300" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">This Month's Revenue</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                ${(mockDashboardStats.revenue.thisMonth / 1000).toFixed(0)}K
              </p>
            </div>
            <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg">
              <Activity className="w-6 h-6 text-blue-600 dark:text-blue-300" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Year's Revenue</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                ${(mockDashboardStats.revenue.thisYear / 1000000).toFixed(1)}M
              </p>
            </div>
            <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-300" />
            </div>
          </div>
        </div>
      </div>

      {/* Appointment Distribution */}
      <div className="lg:col-span-1">
        <AppointmentPieChart
          data={mockChartData.appointments}
          title="Appointment Status Distribution"
        />
      </div>

      {/* Recent Appointments Table */}
      <div className="card p-6">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Recent Appointments
        </h2>
        <DataTable columns={appointmentColumns} data={recentAppointments} />
      </div>

      {/* Alert Box */}
      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4 flex gap-3">
        <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-500 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold text-yellow-900 dark:text-yellow-200">
            Urgent: Low Medicine Stock
          </h3>
          <p className="text-sm text-yellow-800 dark:text-yellow-300 mt-1">
            Metformin stock is running low. Please order immediately.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
