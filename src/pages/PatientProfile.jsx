import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Mail, Phone, FileText } from 'lucide-react'
import { mockPatients } from '../data/mockData'

/**
 * Patient Profile Page
 */
const PatientProfile = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const patient = mockPatients.find((p) => p.id === parseInt(id))

  if (!patient) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 dark:text-gray-400">Patient not found</p>
        <button
          onClick={() => navigate('/patients')}
          className="btn-primary mt-4"
        >
          Back to Patients
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate('/patients')}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {patient.firstName} {patient.lastName}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Patient ID: {patient.id}</p>
        </div>
      </div>

      {/* Personal Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Personal Information
            </h2>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Date of Birth</p>
                <p className="font-medium text-gray-900 dark:text-white">{patient.dateOfBirth}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Gender</p>
                <p className="font-medium text-gray-900 dark:text-white">{patient.gender}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Blood Type</p>
                <p className="font-medium text-gray-900 dark:text-white">{patient.bloodType}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Status</p>
                <span className={`badge ${patient.status === 'Active' ? 'badge-success' : 'badge-warning'}`}>
                  {patient.status}
                </span>
              </div>
            </div>

            {/* Contact Information */}
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Contact Information
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                    <p className="font-medium text-gray-900 dark:text-white">{patient.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Phone</p>
                    <p className="font-medium text-gray-900 dark:text-white">{patient.phone}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Address
              </h3>
              <p className="text-gray-900 dark:text-white">{patient.address}</p>
              <p className="text-gray-600 dark:text-gray-400">
                {patient.city}, {patient.state} {patient.zipCode}
              </p>
            </div>

            {/* Emergency Contact */}
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Emergency Contact
              </h3>
              <div className="space-y-2">
                <p className="text-gray-900 dark:text-white">{patient.emergencyContact}</p>
                <p className="text-gray-600 dark:text-gray-400">{patient.emergencyPhone}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Medical Information Sidebar */}
        <div className="space-y-4">
          {/* Allergies */}
          <div className="card p-4">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
              Allergies
            </h3>
            {patient.allergies.length > 0 ? (
              <ul className="space-y-2">
                {patient.allergies.map((allergy, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-500 rounded-full" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {allergy}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400">None reported</p>
            )}
          </div>

          {/* Current Medications */}
          <div className="card p-4">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
              Current Medications
            </h3>
            {patient.currentMedications.length > 0 ? (
              <ul className="space-y-2">
                {patient.currentMedications.map((med, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {med}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400">None</p>
            )}
          </div>

          {/* Medical History */}
          <div className="card p-4">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
              Medical History
            </h3>
            {patient.medicalHistory.length > 0 ? (
              <ul className="space-y-2">
                {patient.medicalHistory.map((history, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-yellow-500 rounded-full" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {history}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400">None</p>
            )}
          </div>
        </div>
      </div>

      {/* Prescriptions */}
      {patient.prescriptions && patient.prescriptions.length > 0 && (
        <div className="card p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Prescriptions
          </h2>
          <div className="space-y-4">
            {patient.prescriptions.map((rx, idx) => (
              <div
                key={idx}
                className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {rx.medication}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Dosage: {rx.dosage} | Frequency: {rx.frequency}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                      Valid from {rx.startDate} to {rx.endDate} | Prescribed by {rx.doctor}
                    </p>
                  </div>
                  <FileText className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lab Reports */}
      {patient.labReports && patient.labReports.length > 0 && (
        <div className="card p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Lab Reports
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {patient.labReports.map((report, idx) => (
              <div
                key={idx}
                className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
              >
                <p className="font-semibold text-gray-900 dark:text-white">
                  {report.testName}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Date: {report.date}
                </p>
                <div className="flex items-center justify-between mt-3">
                  <span className={`badge ${report.status === 'Completed' ? 'badge-success' : 'badge-warning'}`}>
                    {report.status}
                  </span>
                  {report.result && (
                    <span className="text-sm font-medium text-green-600">
                      {report.result}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default PatientProfile
