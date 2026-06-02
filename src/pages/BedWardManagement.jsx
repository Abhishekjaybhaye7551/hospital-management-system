import React, { useState } from 'react'
import { Plus, Search, Users, BarChart3 } from 'lucide-react'
import toast from 'react-hot-toast'
import { StatusBadge, Modal } from '../components/common'
import { mockWards, mockBeds } from '../data/mockData'

/**
 * Bed & Ward Management Page
 */
const BedWardManagement = () => {
  const [beds, setBeds] = useState(mockBeds)
  const [wards] = useState(mockWards)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedWard, setSelectedWard] = useState('All')
  const [isAdmitModalOpen, setIsAdmitModalOpen] = useState(false)
  const [selectedBed, setSelectedBed] = useState(null)

  const filteredBeds = beds.filter((bed) => {
    const matchesSearch =
      bed.bedNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (bed.patientName && bed.patientName.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesWard = selectedWard === 'All' || bed.wardId === parseInt(selectedWard)

    return matchesSearch && matchesWard
  })

  const handleAdmitClick = (bed) => {
    setSelectedBed(bed)
    setIsAdmitModalOpen(true)
  }

  const handleDischarge = (bedId) => {
    setBeds(beds.map((b) =>
      b.id === bedId ? { ...b, status: 'Available', patientId: null, patientName: null } : b
    ))
    toast.success('Patient discharged successfully')
  }

  const handleAdmitPatient = () => {
    if (selectedBed) {
      setBeds(beds.map((b) =>
        b.id === selectedBed.id
          ? {
            ...b,
            status: 'Occupied',
            patientId: 1,
            patientName: 'New Patient',
            admissionDate: new Date().toISOString().split('T')[0],
          }
          : b
      ))
      toast.success('Patient admitted successfully')
      setIsAdmitModalOpen(false)
    }
  }

  const occupancyRate = (beds.filter((b) => b.status === 'Occupied').length / beds.length) * 100

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Bed & Ward Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage hospital beds and ward occupancy
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Beds</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {beds.length}
          </p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Occupied</p>
          <p className="text-3xl font-bold text-blue-600">
            {beds.filter((b) => b.status === 'Occupied').length}
          </p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Available</p>
          <p className="text-3xl font-bold text-green-600">
            {beds.filter((b) => b.status === 'Available').length}
          </p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Occupancy Rate</p>
          <p className="text-3xl font-bold text-purple-600">
            {occupancyRate.toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Ward Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {wards.map((ward) => {
          const occupancy = ((ward.occupiedBeds / ward.totalBeds) * 100).toFixed(1)
          return (
            <div key={ward.id} className="card p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {ward.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Floor {ward.floor}
                  </p>
                </div>
                <Users className="w-6 h-6 text-sky-600 dark:text-sky-400" />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Beds</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {ward.occupiedBeds}/{ward.totalBeds}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-sky-500 h-2 rounded-full"
                    style={{ width: `${occupancy}%` }}
                  />
                </div>

                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {occupancy}% Occupancy
                </p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Search and Filter */}
      <div className="card p-4 space-y-4">
        <div className="flex gap-4 flex-wrap">
          <div className="flex-1 min-w-[250px]">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search beds or patients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>
          <select
            value={selectedWard}
            onChange={(e) => setSelectedWard(e.target.value)}
            className="input-field"
          >
            <option value="All">All Wards</option>
            {wards.map((ward) => (
              <option key={ward.id} value={ward.id}>
                {ward.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Beds Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredBeds.map((bed) => (
          <div
            key={bed.id}
            className={`card p-4 border-2 ${
              bed.status === 'Occupied'
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                : 'border-green-500 bg-green-50 dark:bg-green-900/20'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-bold text-gray-900 dark:text-white">
                  {bed.bedNumber}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {bed.wardName}
                </p>
              </div>
              <StatusBadge status={bed.status} />
            </div>

            {bed.status === 'Occupied' ? (
              <>
                <div className="bg-white dark:bg-gray-800 rounded p-2 mb-3">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {bed.patientName}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    Admitted: {bed.admissionDate}
                  </p>
                </div>
                <button
                  onClick={() => handleDischarge(bed.id)}
                  className="btn-danger w-full text-sm py-1"
                >
                  Discharge
                </button>
              </>
            ) : (
              <button
                onClick={() => handleAdmitClick(bed)}
                className="btn-primary w-full text-sm py-1"
              >
                Admit Patient
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Admit Patient Modal */}
      <Modal
        isOpen={isAdmitModalOpen}
        onClose={() => setIsAdmitModalOpen(false)}
        title={`Admit Patient to Bed ${selectedBed?.bedNumber}`}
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
              <option>Michael Johnson</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Admission Date
            </label>
            <input type="date" className="input-field" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Reason for Admission
            </label>
            <textarea
              className="input-field h-20 resize-none"
              placeholder="Medical condition or reason..."
            />
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setIsAdmitModalOpen(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              onClick={handleAdmitPatient}
              className="btn-primary flex-1"
            >
              Admit Patient
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default BedWardManagement
