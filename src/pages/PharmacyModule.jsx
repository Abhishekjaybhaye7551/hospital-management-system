import React, { useState } from 'react'
import { Plus, Search, Edit2, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { StatusBadge, DataTable, Modal } from '../components/common'
import { mockMedicines } from '../data/mockData'

/**
 * Pharmacy Module Page
 */
const PharmacyModule = () => {
  const [medicines, setMedicines] = useState(mockMedicines)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingMedicine, setEditingMedicine] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    genericName: '',
    dosage: '',
    form: 'Tablet',
    price: '',
    stock: '',
  })

  const statuses = ['All', 'In Stock', 'Low Stock', 'Out of Stock']

  const filteredMedicines = medicines.filter((med) => {
    const matchesSearch =
      med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      med.genericName.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === 'All' || med.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const columns = [
    { key: 'name', label: 'Medicine Name' },
    { key: 'genericName', label: 'Generic Name' },
    { key: 'dosage', label: 'Dosage' },
    { key: 'manufacturer', label: 'Manufacturer' },
    { key: 'stock', label: 'Stock' },
  ]

  const handleAddMedicine = () => {
    setEditingMedicine(null)
    setFormData({
      name: '',
      genericName: '',
      dosage: '',
      form: 'Tablet',
      price: '',
      stock: '',
    })
    setIsModalOpen(true)
  }

  const handleEdit = (medicine) => {
    setEditingMedicine(medicine)
    setFormData(medicine)
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    setMedicines(medicines.filter((m) => m.id !== id))
    toast.success('Medicine deleted')
  }

  const handleSave = () => {
    if (!formData.name || !formData.genericName || !formData.stock) {
      toast.error('Please fill in all required fields')
      return
    }

    let status = 'In Stock'
    if (formData.stock === 0) status = 'Out of Stock'
    else if (formData.stock < 50) status = 'Low Stock'

    if (editingMedicine) {
      setMedicines(
        medicines.map((m) =>
          m.id === editingMedicine.id
            ? { ...m, ...formData, status }
            : m
        )
      )
      toast.success('Medicine updated')
    } else {
      setMedicines([...medicines, {
        id: Date.now(),
        ...formData,
        stock: parseInt(formData.stock),
        price: parseFloat(formData.price),
        status,
      }])
      toast.success('Medicine added')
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
            Pharmacy
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage medicine inventory and stock
          </p>
        </div>
        <button
          onClick={handleAddMedicine}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Medicine
        </button>
      </div>

      {/* Stock Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Medicines</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {medicines.length}
          </p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">In Stock</p>
          <p className="text-3xl font-bold text-green-600">
            {medicines.filter((m) => m.status === 'In Stock').length}
          </p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Low Stock / Out</p>
          <p className="text-3xl font-bold text-red-600">
            {medicines.filter((m) => m.status !== 'In Stock').length}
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
                placeholder="Search medicines..."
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

      {/* Medicines Table */}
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
                <th className="table-header">Price</th>
                <th className="table-header">Status</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMedicines.map((medicine) => (
                <tr
                  key={medicine.id}
                  className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <td className="table-cell font-medium">{medicine.name}</td>
                  <td className="table-cell">{medicine.genericName}</td>
                  <td className="table-cell">{medicine.dosage}</td>
                  <td className="table-cell">{medicine.manufacturer}</td>
                  <td className="table-cell">
                    <span className="font-medium text-gray-900 dark:text-white">
                      {medicine.stock}
                    </span>
                  </td>
                  <td className="table-cell">${medicine.price.toFixed(2)}</td>
                  <td className="table-cell">
                    <StatusBadge status={medicine.status} />
                  </td>
                  <td className="table-cell flex gap-2">
                    <button
                      onClick={() => handleEdit(medicine)}
                      className="text-blue-600 hover:text-blue-700 dark:hover:text-blue-400 font-medium text-sm flex items-center gap-1"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(medicine.id)}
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

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingMedicine ? 'Edit Medicine' : 'Add New Medicine'}
        size="md"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Medicine Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleFormChange}
                className="input-field"
                placeholder="e.g., Aspirin"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Generic Name *
              </label>
              <input
                type="text"
                name="genericName"
                value={formData.genericName}
                onChange={handleFormChange}
                className="input-field"
                placeholder="e.g., Acetylsalicylic Acid"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Dosage
              </label>
              <input
                type="text"
                name="dosage"
                value={formData.dosage}
                onChange={handleFormChange}
                className="input-field"
                placeholder="e.g., 500mg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Form
              </label>
              <select
                name="form"
                value={formData.form}
                onChange={handleFormChange}
                className="input-field"
              >
                <option>Tablet</option>
                <option>Capsule</option>
                <option>Injection</option>
                <option>Syrup</option>
                <option>Cream</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Price ($)
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleFormChange}
                className="input-field"
                step="0.01"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Stock Quantity *
              </label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleFormChange}
                className="input-field"
                placeholder="0"
              />
            </div>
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
              {editingMedicine ? 'Update' : 'Add'} Medicine
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default PharmacyModule
