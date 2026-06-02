import React, { useState } from 'react'
import { Plus, Search, Upload, FileText } from 'lucide-react'
import toast from 'react-hot-toast'
import { StatusBadge, DataTable, Modal } from '../components/common'
import { mockLabTests } from '../data/mockData'

/**
 * Laboratory Module Page
 */
const LaboratoryModule = () => {
  const [tests, setTests] = useState(mockLabTests)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedTest, setSelectedTest] = useState(null)

  const statuses = ['All', 'Pending', 'In Progress', 'Completed']

  const filteredTests = tests.filter((test) => {
    const matchesSearch =
      test.testName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.patientName.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === 'All' || test.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const columns = [
    { key: 'testName', label: 'Test Name' },
    { key: 'patientName', label: 'Patient' },
    { key: 'requestDate', label: 'Request Date' },
    { key: 'dueDate', label: 'Due Date' },
  ]

  const handleRequestTest = () => {
    toast.success('Test request added')
    setIsModalOpen(true)
  }

  const handleUploadReport = (test) => {
    setSelectedTest(test)
    toast.success('Report uploaded successfully')
  }

  const handleMarkCompleted = (testId) => {
    setTests(
      tests.map((t) =>
        t.id === testId
          ? { ...t, status: 'Completed', result: 'Normal' }
          : t
      )
    )
    toast.success('Test marked as completed')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Laboratory
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage lab tests and results
          </p>
        </div>
        <button
          onClick={handleRequestTest}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Request Test
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Tests</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {tests.length}
          </p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Pending</p>
          <p className="text-3xl font-bold text-yellow-600">
            {tests.filter((t) => t.status === 'Pending').length}
          </p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">In Progress</p>
          <p className="text-3xl font-bold text-blue-600">
            {tests.filter((t) => t.status === 'In Progress').length}
          </p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Completed</p>
          <p className="text-3xl font-bold text-green-600">
            {tests.filter((t) => t.status === 'Completed').length}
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
                placeholder="Search tests or patients..."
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

      {/* Tests Table */}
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
                <th className="table-header">Result</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTests.map((test) => (
                <tr
                  key={test.id}
                  className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <td className="table-cell font-medium">{test.testName}</td>
                  <td className="table-cell">{test.patientName}</td>
                  <td className="table-cell">{test.requestDate}</td>
                  <td className="table-cell">{test.dueDate}</td>
                  <td className="table-cell">
                    <StatusBadge status={test.status} />
                  </td>
                  <td className="table-cell">
                    {test.result ? (
                      <span className="text-sm font-medium text-green-600">
                        {test.result}
                      </span>
                    ) : (
                      <span className="text-sm text-gray-500">-</span>
                    )}
                  </td>
                  <td className="table-cell flex gap-2 flex-wrap">
                    {test.status === 'In Progress' && (
                      <button
                        onClick={() => handleMarkCompleted(test.id)}
                        className="text-green-600 hover:text-green-700 dark:hover:text-green-400 font-medium text-sm"
                      >
                        Complete
                      </button>
                    )}
                    {test.status === 'Completed' && (
                      <button className="text-blue-600 hover:text-blue-700 dark:hover:text-blue-400 font-medium text-sm flex items-center gap-1">
                        <FileText className="w-4 h-4" />
                        Report
                      </button>
                    )}
                    {test.status !== 'Completed' && (
                      <button
                        onClick={() => handleUploadReport(test)}
                        className="text-purple-600 hover:text-purple-700 dark:hover:text-purple-400 font-medium text-sm flex items-center gap-1"
                      >
                        <Upload className="w-4 h-4" />
                        Upload
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Request Test Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Request Lab Test"
        size="md"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Patient
            </label>
            <select className="input-field">
              <option>Select patient</option>
              <option>John Doe</option>
              <option>Jane Smith</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Test Type
            </label>
            <select className="input-field">
              <option>Complete Blood Count (CBC)</option>
              <option>Lipid Panel</option>
              <option>Thyroid Function Test</option>
              <option>COVID-19 RT-PCR</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Due Date
            </label>
            <input type="date" className="input-field" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Notes
            </label>
            <textarea
              className="input-field h-20 resize-none"
              placeholder="Any special instructions..."
            />
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setIsModalOpen(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button onClick={() => setIsModalOpen(false)} className="btn-primary flex-1">
              Request Test
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default LaboratoryModule
