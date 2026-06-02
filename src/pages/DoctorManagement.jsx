import React, { useState } from 'react'
import { Plus, Search, Filter, Star } from 'lucide-react'
import toast from 'react-hot-toast'
import { mockDoctors } from '../data/mockData'

/**
 * Doctor Management Page
 */
const DoctorManagement = () => {
  const [doctors] = useState(mockDoctors)
  const [searchTerm, setSearchTerm] = useState('')
  const [specialityFilter, setSpecialityFilter] = useState('All')

  const specialties = ['All', ...new Set(doctors.map((d) => d.specialization))]

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesSpecialty =
      specialityFilter === 'All' || doctor.specialization === specialityFilter

    return matchesSearch && matchesSpecialty
  })

  const handleSchedule = (doctor) => {
    toast.success(`Viewing schedule for Dr. ${doctor.firstName} ${doctor.lastName}`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Doctors Directory
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage doctor profiles and schedules
          </p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Add Doctor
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
                placeholder="Search by name or specialization..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={specialityFilter}
              onChange={(e) => setSpecialityFilter(e.target.value)}
              className="input-field py-2"
            >
              {specialties.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <div key={doctor.id} className="card card-hover p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Dr. {doctor.firstName} {doctor.lastName}
                </h3>
                <p className="text-sm text-sky-600 dark:text-sky-400">
                  {doctor.specialization}
                </p>
              </div>
              <div
                className={`w-8 h-8 rounded-full ${
                  doctor.isAvailable
                    ? 'bg-green-100 dark:bg-green-900'
                    : 'bg-gray-100 dark:bg-gray-700'
                }`}
              >
                <div
                  className={`w-full h-full rounded-full ${
                    doctor.isAvailable ? 'bg-green-500' : 'bg-gray-500'
                  }`}
                />
              </div>
            </div>

            {/* Experience */}
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              {doctor.experience} years experience
            </p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(doctor.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300 dark:text-gray-600'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {doctor.rating} ({doctor.reviews} reviews)
              </span>
            </div>

            {/* Contact */}
            <div className="space-y-2 py-4 border-t border-b border-gray-200 dark:border-gray-700">
              <p className="text-sm">
                <span className="text-gray-600 dark:text-gray-400">Email:</span>
                <span className="ml-2 text-gray-900 dark:text-white">{doctor.email}</span>
              </p>
              <p className="text-sm">
                <span className="text-gray-600 dark:text-gray-400">Phone:</span>
                <span className="ml-2 text-gray-900 dark:text-white">{doctor.phone}</span>
              </p>
            </div>

            {/* Availability */}
            <div className="mt-4 mb-4">
              <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                Availability
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {doctor.availability}
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button
                onClick={() => handleSchedule(doctor)}
                className="btn-primary flex-1"
              >
                View Schedule
              </button>
              <button className="btn-secondary flex-1">Edit</button>
            </div>
          </div>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">No doctors found</p>
        </div>
      )}
    </div>
  )
}

export default DoctorManagement
