/**
 * Validation Schemas using Zod
 */
import { z } from 'zod'

// Login validation
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().optional(),
})

// Patient validation
export const patientSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Invalid phone number'),
  dateOfBirth: z.string().optional(),
  gender: z.string().optional(),
  bloodType: z.string().optional(),
  address: z.string().optional(),
})

// Doctor validation
export const doctorSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  specialization: z.string().min(1, 'Specialization is required'),
  licenseNumber: z.string().min(1, 'License number is required'),
  experience: z.number().min(0, 'Experience must be non-negative'),
})

// Appointment validation
export const appointmentSchema = z.object({
  patientId: z.number().min(1, 'Patient is required'),
  doctorId: z.number().min(1, 'Doctor is required'),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  reason: z.string().optional(),
  notes: z.string().optional(),
})

// Medicine validation
export const medicineSchema = z.object({
  name: z.string().min(1, 'Medicine name is required'),
  genericName: z.string().min(1, 'Generic name is required'),
  dosage: z.string().optional(),
  form: z.string().optional(),
  price: z.number().min(0, 'Price must be non-negative'),
  stock: z.number().min(0, 'Stock must be non-negative'),
})

/**
 * Common utility functions
 */

// Format currency
export const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)
}

// Format date
export const formatDate = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date))
}

// Format time
export const formatTime = (time) => {
  const [hours, minutes] = time.split(':')
  const hour = parseInt(hours)
  const ampm = hour >= 12 ? 'PM' : 'AM'
  const displayHour = hour % 12 || 12
  return `${displayHour}:${minutes} ${ampm}`
}

// Generate random ID
export const generateId = () => {
  return Math.random().toString(36).substr(2, 9)
}

// Truncate text
export const truncateText = (text, length = 50) => {
  if (text.length > length) {
    return text.substr(0, length) + '...'
  }
  return text
}

// Capitalize first letter
export const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

// Check if email is valid
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Check if phone is valid
export const isValidPhone = (phone) => {
  const phoneRegex = /^[0-9-+().\s]{10,}$/
  return phoneRegex.test(phone)
}

// Get color for status
export const getStatusColor = (status) => {
  const colorMap = {
    'Active': 'bg-green-100 text-green-800',
    'Inactive': 'bg-gray-100 text-gray-800',
    'Pending': 'bg-yellow-100 text-yellow-800',
    'Completed': 'bg-green-100 text-green-800',
    'Scheduled': 'bg-blue-100 text-blue-800',
    'Cancelled': 'bg-red-100 text-red-800',
    'Paid': 'bg-green-100 text-green-800',
    'Overdue': 'bg-red-100 text-red-800',
    'In Stock': 'bg-green-100 text-green-800',
    'Low Stock': 'bg-yellow-100 text-yellow-800',
    'Out of Stock': 'bg-red-100 text-red-800',
    'Available': 'bg-green-100 text-green-800',
    'Occupied': 'bg-blue-100 text-blue-800',
    'In Progress': 'bg-blue-100 text-blue-800',
  }
  return colorMap[status] || 'bg-gray-100 text-gray-800'
}

// Get initials from name
export const getInitials = (firstName, lastName) => {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
}

// Sleep function (for demo purposes)
export const sleep = (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Export types
export const validationSchemas = {
  login: loginSchema,
  patient: patientSchema,
  doctor: doctorSchema,
  appointment: appointmentSchema,
  medicine: medicineSchema,
}
