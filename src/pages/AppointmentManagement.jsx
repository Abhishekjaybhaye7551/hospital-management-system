import React, { useState } from 'react'
import { Plus, Search, Calendar } from 'lucide-react'
import toast from 'react-hot-toast'
import { DataTable, Modal, StatusBadge } from '../components/common'
import { mockAppointments, mockDoctors, mockPatients } from '../data/mockData'

/**
 * Appointment Management Page
 */
const AppointmentManagement = () => {
  const [appointments, setAppointments] = useState(mockAppointments)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    patientId: '',
    doctorId: '',
    date: '',
    time: '',
    reason: '',
    notes: '',
  })

  const statuses = ['All', 'Scheduled', 'Completed', 'Cancelled']

  const filteredAppointments = appointments.filter((apt) => {
    const matchesSearch =
      apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.doctorName.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === 'All' || apt.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const columns = [
    { key: 'patientName', label: 'Patient' },
    { key: 'doctorName', label: 'Doctor' },
    { key: 'date', label: 'Date' },
    { key: 'time', label: 'Time' },
    { key: 'reason', label: 'Reason' },
  ]

  const handleAddAppointment = () => {
    setFormData({
      patientId: '',
      doctorId: '',
      date: '',
      time: '',
      reason: '',
      notes: '',
    })
    setIsModalOpen(true)
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSave = () => {
    if (!formData.patientId || !formData.doctorId || !formData.date || !formData.time) {
      toast.error('Please fill in all required fields')
      return
    }

    const patient = mockPatients.find((p) => p.id === parseInt(formData.patientId))
    const doctor = mockDoctors.find((d) => d.id === parseInt(formData.doctorId))

    const newAppointment = {
      id: appointments.length + 1,
      patientId: parseInt(formData.patientId),
      patientName: patient.firstName + ' ' + patient.lastName,
      doctorId: parseInt(formData.doctorId),
      doctorName: 'Dr. ' + doctor.firstName + ' ' + doctor.lastName,
      specialization: doctor.specialization,
      date: formData.date,
      time: formData.time,
      status: 'Scheduled',
      reason: formData.reason,
      notes: formData.notes,
      createdAt: new Date().toISOString().split('T')[0],
    }

    setAppointments([...appointments, newAppointment])
    toast.success('Appointment booked successfully')
    setIsModalOpen(false)
  }

  const handleCancel = (id) => {
    setAppointments(
      appointments.map((apt) =>
        apt.id === id ? { ...apt, status: 'Cancelled' } : apt
      )
    )
    toast.success('Appointment cancelled')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Appointments
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage and schedule patient appointments
          </p>
        </div>
        <button
          onClick={handleAddAppointment}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Book Appointment
        </button>
      </div>

      {/* Search and Filter */}
      <div className="card p-4 space-y-4">
        <div className="flex gap-4 flex-wrap">
          <div className="flex-1 min-w-[250px]">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by patient or doctor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-field"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Calendar View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {/* Appointments Table */}
          <div className="card p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    {columns.map((col) => (
                      <th key={col.key} className="table-header">
                        {col.label}
                      </th>
                    ))}
                    <th className="table-header">Status</th>
                    <th className="table-header">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAppointments.map((apt) => (
                    <tr
                      key={apt.id}
                      className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      <td className="table-cell">{apt.patientName}</td>
                      <td className="table-cell">{apt.doctorName}</td>
                      <td className="table-cell">{apt.date}</td>
                      <td className="table-cell">{apt.time}</td>
                      <td className="table-cell">{apt.reason}</td>
                      <td className="table-cell">
                        <StatusBadge status={apt.status} />
                      </td>
                      <td className="table-cell">
                        {apt.status === 'Scheduled' && (
                          <button
                            onClick={() => handleCancel(apt.id)}
                            className="text-red-600 hover:text-red-700 dark:hover:text-red-400 font-medium text-sm"
                          >
                            Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="space-y-4">
          <div className="card p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Today's Schedule
            </h3>
            <div className="space-y-3">
              {appointments
                .filter((apt) => apt.status === 'Scheduled')
                .slice(0, 5)
                .map((apt) => (
                  <div
                    key={apt.id}
                    className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-700"
                  >
                    <p className="font-medium text-sm text-gray-900 dark:text-white">
                      {apt.patientName}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      {apt.time} - {apt.doctorName}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Book Appointment Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Book Appointment"
        size="lg"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Patient *
              </label>
              <select
                name="patientId"
                value={formData.patientId}
                onChange={handleFormChange}
                className="input-field"
              >
                <option value="">Select patient</option>
                {mockPatients.map((patient) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.firstName} {patient.lastName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Doctor *
              </label>
              <select
                name="doctorId"
                value={formData.doctorId}
                onChange={handleFormChange}
                className="input-field"
              >
                <option value="">Select doctor</option>
                {mockDoctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.id}>
                    Dr. {doctor.firstName} {doctor.lastName} ({doctor.specialization})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Date *
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleFormChange}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Time *
              </label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleFormChange}
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Reason for Visit
            </label>
            <input
              type="text"
              name="reason"
              value={formData.reason}
              onChange={handleFormChange}
              className="input-field"
              placeholder="e.g., Regular checkup, Follow-up"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Additional Notes
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleFormChange}
              className="input-field h-24 resize-none"
              placeholder="Any special requirements or notes..."
            />
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <button onClick={() => setIsModalOpen(false)} className="btn-secondary flex-1">
              Cancel
            </button>
            <button onClick={handleSave} className="btn-primary flex-1">
              Book Appointment
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default AppointmentManagement
