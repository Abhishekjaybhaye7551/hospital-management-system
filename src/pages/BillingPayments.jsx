import React, { useState } from 'react'
import { Plus, Search, Download, Eye } from 'lucide-react'
import toast from 'react-hot-toast'
import { StatusBadge, DataTable, Modal } from '../components/common'
import { mockInvoices } from '../data/mockData'

/**
 * Billing & Payments Page
 */
const BillingPayments = () => {
  const [invoices, setInvoices] = useState(mockInvoices)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [selectedInvoice, setSelectedInvoice] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const statuses = ['All', 'Paid', 'Pending', 'Overdue']

  const filteredInvoices = invoices.filter((inv) => {
    const matchesSearch =
      inv.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === 'All' || inv.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const columns = [
    { key: 'id', label: 'Invoice ID' },
    { key: 'patientName', label: 'Patient' },
    { key: 'date', label: 'Date' },
    { key: 'amount', label: 'Amount' },
    { key: 'status', label: 'Status' },
  ]

  const handleViewInvoice = (invoice) => {
    setSelectedInvoice(invoice)
    setIsModalOpen(true)
  }

  const handlePayment = (invoice) => {
    setInvoices(
      invoices.map((inv) =>
        inv.id === invoice.id
          ? { ...inv, status: 'Paid', paymentDate: new Date().toISOString().split('T')[0] }
          : inv
      )
    )
    setIsModalOpen(false)
    toast.success('Payment processed successfully')
  }

  const totalRevenue = invoices
    .filter((inv) => inv.status === 'Paid')
    .reduce((sum, inv) => sum + inv.amount, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Billing & Payments
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage invoices and payment records
          </p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Generate Invoice
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Revenue</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            ${totalRevenue.toLocaleString()}
          </p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Pending Amount</p>
          <p className="text-3xl font-bold text-yellow-600">
            ${invoices
              .filter((inv) => inv.status === 'Pending' || inv.status === 'Overdue')
              .reduce((sum, inv) => sum + inv.amount, 0)
              .toLocaleString()}
          </p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Invoices</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {invoices.length}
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
                placeholder="Search by patient or invoice ID..."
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

      {/* Invoices Table */}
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
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map((invoice) => (
                <tr
                  key={invoice.id}
                  className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <td className="table-cell font-medium">{invoice.id}</td>
                  <td className="table-cell">{invoice.patientName}</td>
                  <td className="table-cell">{invoice.date}</td>
                  <td className="table-cell">${invoice.amount.toLocaleString()}</td>
                  <td className="table-cell">
                    <StatusBadge status={invoice.status} />
                  </td>
                  <td className="table-cell flex gap-2">
                    <button
                      onClick={() => handleViewInvoice(invoice)}
                      className="text-blue-600 hover:text-blue-700 dark:hover:text-blue-400 font-medium text-sm flex items-center gap-1"
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                    <button className="text-gray-600 hover:text-gray-700 dark:hover:text-gray-400">
                      <Download className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Details Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Invoice ${selectedInvoice?.id}`}
        size="lg"
      >
        {selectedInvoice && (
          <div className="space-y-4">
            {/* Header */}
            <div className="flex justify-between items-start mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Invoice ID</p>
                <p className="font-bold text-gray-900 dark:text-white">
                  {selectedInvoice.id}
                </p>
              </div>
              <StatusBadge status={selectedInvoice.status} />
            </div>

            {/* Patient and Date */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Patient</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {selectedInvoice.patientName}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Date</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {selectedInvoice.date}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Due Date</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {selectedInvoice.dueDate}
                </p>
              </div>
            </div>

            {/* Items */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <p className="font-semibold text-gray-900 dark:text-white mb-3">
                Invoice Items
              </p>
              <div className="space-y-2">
                {selectedInvoice.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">
                      {item.description}
                    </span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      ${item.amount.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <span className="font-semibold text-gray-900 dark:text-white">
                  Total Amount
                </span>
                <span className="font-bold text-lg text-gray-900 dark:text-white">
                  ${selectedInvoice.amount.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Actions */}
            {selectedInvoice.status !== 'Paid' && (
              <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="btn-secondary flex-1"
                >
                  Close
                </button>
                <button
                  onClick={() => handlePayment(selectedInvoice)}
                  className="btn-primary flex-1"
                >
                  Process Payment
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}

export default BillingPayments
