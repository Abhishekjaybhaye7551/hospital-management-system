import React, { useState } from 'react'
import { Plus, Search, Edit2, Trash2, Calendar } from 'lucide-react'
import toast from 'react-hot-toast'
import { StatusBadge, DataTable, Modal } from '../components/common'
import { mockStaff } from '../data/mockData'

/**
 * Staff Management Page
 */
const StaffManagement = () => {
  const [staff, setStaff] = useState(mockStaff)
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('All')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingStaff, setEditingStaff] = useState(null)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: 'Nurse',
    department: '',
    shift: 'Morning (8 AM - 4 PM)',
  })

  const roles = ['All', 'Nurse', 'Doctor', 'Lab Technician', 'Receptionist', 'Admin']

  const filteredStaff = staff.filter((s) => {
    const matchesSearch =
      `${s.firstName} ${s.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesRole = roleFilter === 'All' || s.role === roleFilter

    return matchesSearch && matchesRole
  })

  const columns = [
    { key: 'firstName', label: 'First Name' },
    { key: 'lastName', label: 'Last Name' },
    { key: 'role', label: 'Role' },
    { key: 'department', label: 'Department' },
    { key: 'shift', label: 'Shift' },
  ]

  const handleAddStaff = () => {
    setEditingStaff(null)
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      role: 'Nurse',
      department: '',
      shift: 'Morning (8 AM - 4 PM)',
    })
    setIsModalOpen(true)
  }

  const handleEdit = (staffMember) => {
    setEditingStaff(staffMember)
    setFormData(staffMember)
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    setStaff(staff.filter((s) => s.id !== id))
    toast.success('Staff member deleted')
  }

  const handleSave = () => {
    if (!formData.firstName || !formData.lastName || !formData.email) {
      toast.error('Please fill in all required fields')
      return
    }

    if (editingStaff) {
      setStaff(
        staff.map((s) =>
          s.id === editingStaff.id ? { ...s, ...formData } : s
        )
      )
      toast.success('Staff member updated')
    } else {
      setStaff([...staff, {
        id: Date.now(),
        ...formData,
        status: 'Active',
        joinDate: new Date().toISOString().split('T')[0],
      }])
      toast.success('Staff member added')
    }
    setIsModalOpen(false)
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Staff Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage hospital staff, roles, and schedules
          </p>
        </div>
        <button
          onClick={handleAddStaff}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Staff Member
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Staff</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {staff.length}
          </p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Active</p>
          <p className="text-3xl font-bold text-green-600">
            {staff.filter((s) => s.status === 'Active').length}
          </p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Nurses</p>
          <p className="text-3xl font-bold text-blue-600">
            {staff.filter((s) => s.role === 'Nurse').length}
          </p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Other Staff</p>
          <p className="text-3xl font-bold text-purple-600">
            {staff.filter((s) => s.role !== 'Nurse').length}
          </p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="card p-4 space-y-4">
        <div className="flex gap-4 flex-wrap">
          <div className="flex-1 min-w-[250px]">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search staff members..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="input-field"
          >
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Staff Table */}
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
                <th className="table-header">Email</th>
                <th className="table-header">Status</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStaff.map((s) => (
                <tr
                  key={s.id}
                  className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <td className="table-cell">{s.firstName}</td>
                  <td className="table-cell">{s.lastName}</td>
                  <td className="table-cell font-medium">{s.role}</td>
                  <td className="table-cell">{s.department}</td>
                  <td className="table-cell text-sm">{s.shift}</td>
                  <td className="table-cell text-sm">{s.email}</td>
                  <td className="table-cell">
                    <StatusBadge status={s.status} />
                  </td>
                  <td className="table-cell flex gap-2">
                    <button
                      onClick={() => handleEdit(s)}
                      className="text-blue-600 hover:text-blue-700 dark:hover:text-blue-400 font-medium text-sm flex items-center gap-1"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(s.id)}
                      className="text-red-600 hover:text-red-700 dark:hover:text-red-400 font-medium text-sm flex items-center gap-1"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Shift Schedule View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Morning Shift (8 AM - 4 PM)
          </h3>
          <div className="space-y-2">
            {staff
              .filter((s) => s.shift.includes('Morning'))
              .map((s) => (
                <div key={s.id} className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {s.firstName} {s.lastName}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{s.role}</p>
                </div>
              ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Evening Shift (4 PM - 12 AM)
          </h3>
          <div className="space-y-2">
            {staff
              .filter((s) => s.shift.includes('Evening'))
              .map((s) => (
                <div key={s.id} className="p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {s.firstName} {s.lastName}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{s.role}</p>
                </div>
              ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Night Shift (12 AM - 8 AM)
          </h3>
          <div className="space-y-2">
            {staff
              .filter((s) => s.shift.includes('Night'))
              .map((s) => (
                <div key={s.id} className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {s.firstName} {s.lastName}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{s.role}</p>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingStaff ? 'Edit Staff Member' : 'Add New Staff Member'}
        size="md"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                First Name *
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleFormChange}
                className="input-field"
                placeholder="John"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Last Name *
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleFormChange}
                className="input-field"
                placeholder="Doe"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Email *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleFormChange}
              className="input-field"
              placeholder="john@hospital.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleFormChange}
              className="input-field"
              placeholder="555-0100"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Role
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleFormChange}
                className="input-field"
              >
                {roles.filter((r) => r !== 'All').map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Department
              </label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleFormChange}
                className="input-field"
                placeholder="e.g., Cardiology"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Shift
            </label>
            <select
              name="shift"
              value={formData.shift}
              onChange={handleFormChange}
              className="input-field"
            >
              <option>Morning (8 AM - 4 PM)</option>
              <option>Evening (4 PM - 12 AM)</option>
              <option>Night (12 AM - 8 AM)</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setIsModalOpen(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="btn-primary flex-1"
            >
              {editingStaff ? 'Update' : 'Add'} Staff
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default StaffManagement
