# Hospital Management System Frontend

A modern, responsive hospital management system frontend built with React.js, Tailwind CSS, and Material UI.

## Features

### Modules
- **Dashboard**: Real-time statistics, charts, and recent appointments
- **Patient Management**: Comprehensive patient records with medical history, prescriptions, and lab reports
- **Doctor Management**: Doctor directory with profiles, specializations, and availability
- **Appointment Management**: Calendar-based appointment booking and scheduling
- **Billing & Payments**: Invoice management, payment tracking, and revenue overview
- **Pharmacy**: Medicine inventory management with stock tracking
- **Laboratory**: Lab test requests, results, and report management
- **Bed & Ward Management**: Bed occupancy visualization and patient admission/discharge
- **Staff Management**: Staff directory, role management, and shift scheduling

### UI/UX Features
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Dark Mode Support**: Toggle between light and dark themes
- **Modern Healthcare Design**: White, blue, and teal color palette
- **Loading Skeletons**: Smooth loading states for data fetching
- **Toast Notifications**: Real-time feedback for user actions
- **Modal Dialogs**: Clean modal interactions for CRUD operations
- **Data Tables**: Sortable and filterable data tables
- **Charts & Analytics**: Recharts for data visualization

## Tech Stack

### Frontend Framework
- **React.js** - UI library
- **React Router v6** - Client-side routing
- **Vite** - Build tool and dev server

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **Material UI** - Component library
- **PostCSS** - CSS processing

### State Management & Data Fetching
- **Redux Toolkit** - State management (optional)
- **TanStack Query (React Query)** - Server state management
- **Zustand** - Lightweight state management

### Forms & Validation
- **React Hook Form** - Flexible form management
- **Zod** - Schema validation

### UI Components & Icons
- **Recharts** - Charts and visualizations
- **Lucide React** - Icon library
- **React Hot Toast** - Toast notifications

### Utilities
- **Axios** - HTTP client
- **Date-fns** - Date manipulation
- **CLSX** - Classname utility

## Project Structure

```
src/
├── components/
│   ├── common/           # Reusable components
│   │   ├── index.js      # Export file for common components
│   │   ├── ProtectedRoute.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Navbar.jsx
│   ├── dashboard/        # Dashboard components
│   ├── forms/            # Form components
├── pages/                # Page components
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── PatientManagement.jsx
│   ├── PatientProfile.jsx
│   ├── DoctorManagement.jsx
│   ├── AppointmentManagement.jsx
│   ├── BillingPayments.jsx
│   ├── PharmacyModule.jsx
│   ├── LaboratoryModule.jsx
│   ├── BedWardManagement.jsx
│   ├── StaffManagement.jsx
│   └── NotFound.jsx
├── layouts/              # Layout components
│   └── MainLayout.jsx
├── hooks/                # Custom React hooks
│   └── useAuth.js
├── services/             # API services
│   └── api.js
├── store/                # Redux store
│   ├── index.js
│   └── slices/
│       ├── authSlice.js
│       └── themeSlice.js
├── data/                 # Mock data
│   └── mockData.js
├── utils/                # Utility functions
├── styles/               # Global styles
│   └── index.css
├── App.jsx               # Main app component
├── main.jsx              # Entry point
public/                  # Static files
tailwind.config.js       # Tailwind configuration
postcss.config.js        # PostCSS configuration
vite.config.js           # Vite configuration
package.json             # Dependencies
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Steps

1. **Clone or extract the project**
   ```bash
   cd hospital-management-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:3000`

## Demo Credentials

- **Email**: admin@hospital.com
- **Password**: password123

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Features & Components

### Authentication
- Login page with validation
- Protected routes for authenticated users
- JWT token-based authentication
- Remember me functionality

### Dashboard
- Real-time statistics cards
- Patient admissions chart
- Revenue overview chart
- Appointment status pie chart
- Recent appointments table
- Alert notifications

### Patient Management
- Patient list with search and filter
- Add/Edit/Delete patient functionality
- Patient profile with detailed medical information
- Medical history tracking
- Prescription management
- Lab reports viewing

### Doctor Management
- Doctor directory with search and filter
- Specialization-based filtering
- Doctor profiles with ratings
- Availability status
- Schedule management

### Appointment Management
- Calendar-based appointment booking
- Appointment list with filtering
- Status tracking (Scheduled, Completed, Cancelled)
- Doctor and patient selection
- Appointment notes

### Billing & Payments
- Invoice list and search
- Payment status tracking
- Revenue dashboard
- Invoice generation
- Payment processing

### Pharmacy
- Medicine inventory table
- Stock status indicators
- Add/Edit/Delete medicines
- Stock level monitoring

### Laboratory
- Lab test requests
- Test status tracking
- Result management
- Report uploading

### Bed & Ward Management
- Ward overview with occupancy rates
- Bed status visualization
- Patient admission/discharge
- Bed availability tracking

### Staff Management
- Staff directory with search
- Role-based filtering
- Shift scheduling
- Staff attendance tracking
- Add/Edit/Delete staff

## Mock Data

The application comes with pre-loaded mock data for:
- Patients (4 samples)
- Doctors (4 samples)
- Appointments (4 samples)
- Medicines (4 samples)
- Lab tests (4 samples)
- Beds & Wards (5 beds across 4 wards)
- Staff (4 members)
- Dashboard statistics and charts

## API Integration

The application is designed for easy integration with a backend API. API service methods are provided in `src/services/api.js`:

- `authAPI` - Authentication endpoints
- `patientsAPI` - Patient management
- `doctorsAPI` - Doctor management
- `appointmentsAPI` - Appointments
- `billingAPI` - Billing & payments
- `pharmacyAPI` - Pharmacy management
- `laboratoryAPI` - Lab tests
- `bedsAPI` - Bed management
- `staffAPI` - Staff management
- `dashboardAPI` - Dashboard data

Replace mock data with actual API calls by updating the API endpoints.

## Styling Customization

### Tailwind Colors
The color scheme is customizable in `tailwind.config.js`:
- Primary colors (sky blue)
- Teal accent colors
- Healthcare-specific colors

### Dark Mode
Dark mode is supported throughout the application. Toggle in the sidebar to switch between light and dark themes.

## Performance Optimizations

- React Query for efficient data fetching and caching
- Code splitting with React Router
- Lazy loading of components
- Optimized re-renders
- CSS minification with Tailwind

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload dist folder to Netlify
```

### Deploy to other platforms
The `dist/` folder contains the production build ready for deployment to any static hosting service.

## Troubleshooting

### Port Already in Use
If port 3000 is already in use, update the port in `vite.config.js`:
```javascript
server: {
  port: 3001, // Change to different port
}
```

### Module Not Found
Run `npm install` to ensure all dependencies are installed.

### API Connection Issues
- Verify the API URL in `.env` file
- Check if backend server is running
- Review network requests in browser DevTools

## Future Enhancements

- Real backend API integration
- User authentication with OAuth
- Advanced analytics and reports
- Email notifications
- SMS alerts
- Video consultation feature
- Mobile app (React Native)
- Advanced scheduling algorithms
- Prescription management system
- Insurance integration

## Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues, questions, or suggestions, please create an issue in the repository or contact the development team.

---

**Built with ❤️ for healthcare professionals**
