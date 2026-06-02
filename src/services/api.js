import axios from 'axios'

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Handle response errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default apiClient

// Auth API
export const authAPI = {
  login: (email, password) => apiClient.post('/auth/login', { email, password }),
  logout: () => apiClient.post('/auth/logout'),
  getProfile: () => apiClient.get('/auth/profile'),
}

// Patients API
export const patientsAPI = {
  getAll: (params) => apiClient.get('/patients', { params }),
  getById: (id) => apiClient.get(`/patients/${id}`),
  create: (data) => apiClient.post('/patients', data),
  update: (id, data) => apiClient.put(`/patients/${id}`, data),
  delete: (id) => apiClient.delete(`/patients/${id}`),
}

// Doctors API
export const doctorsAPI = {
  getAll: (params) => apiClient.get('/doctors', { params }),
  getById: (id) => apiClient.get(`/doctors/${id}`),
  create: (data) => apiClient.post('/doctors', data),
  update: (id, data) => apiClient.put(`/doctors/${id}`, data),
  delete: (id) => apiClient.delete(`/doctors/${id}`),
}

// Appointments API
export const appointmentsAPI = {
  getAll: (params) => apiClient.get('/appointments', { params }),
  getById: (id) => apiClient.get(`/appointments/${id}`),
  create: (data) => apiClient.post('/appointments', data),
  update: (id, data) => apiClient.put(`/appointments/${id}`, data),
  delete: (id) => apiClient.delete(`/appointments/${id}`),
  getAvailableSlots: (doctorId, date) => apiClient.get(`/appointments/available-slots/${doctorId}/${date}`),
}

// Billing API
export const billingAPI = {
  getInvoices: (params) => apiClient.get('/billing/invoices', { params }),
  getInvoiceById: (id) => apiClient.get(`/billing/invoices/${id}`),
  createInvoice: (data) => apiClient.post('/billing/invoices', data),
  getPaymentHistory: () => apiClient.get('/billing/payments'),
  processPayment: (data) => apiClient.post('/billing/payments', data),
}

// Pharmacy API
export const pharmacyAPI = {
  getMedicines: (params) => apiClient.get('/pharmacy/medicines', { params }),
  getMedicineById: (id) => apiClient.get(`/pharmacy/medicines/${id}`),
  addMedicine: (data) => apiClient.post('/pharmacy/medicines', data),
  updateMedicine: (id, data) => apiClient.put(`/pharmacy/medicines/${id}`, data),
  deleteMedicine: (id) => apiClient.delete(`/pharmacy/medicines/${id}`),
}

// Laboratory API
export const laboratoryAPI = {
  getTests: (params) => apiClient.get('/laboratory/tests', { params }),
  getTestById: (id) => apiClient.get(`/laboratory/tests/${id}`),
  createTest: (data) => apiClient.post('/laboratory/tests', data),
  uploadReport: (testId, file) => {
    const formData = new FormData()
    formData.append('file', file)
    return apiClient.post(`/laboratory/tests/${testId}/upload-report`, formData)
  },
}

// Beds API
export const bedsAPI = {
  getAll: (params) => apiClient.get('/beds', { params }),
  getById: (id) => apiClient.get(`/beds/${id}`),
  getWards: () => apiClient.get('/beds/wards'),
  admitPatient: (bedId, data) => apiClient.post(`/beds/${bedId}/admit`, data),
  dischargePatient: (bedId, data) => apiClient.post(`/beds/${bedId}/discharge`, data),
}

// Staff API
export const staffAPI = {
  getAll: (params) => apiClient.get('/staff', { params }),
  getById: (id) => apiClient.get(`/staff/${id}`),
  create: (data) => apiClient.post('/staff', data),
  update: (id, data) => apiClient.put(`/staff/${id}`, data),
  delete: (id) => apiClient.delete(`/staff/${id}`),
  getAttendance: (staffId) => apiClient.get(`/staff/${staffId}/attendance`),
}

// Dashboard API
export const dashboardAPI = {
  getStats: () => apiClient.get('/dashboard/stats'),
  getChartData: () => apiClient.get('/dashboard/chart-data'),
  getRecentAppointments: () => apiClient.get('/dashboard/recent-appointments'),
  getNotifications: () => apiClient.get('/dashboard/notifications'),
}
