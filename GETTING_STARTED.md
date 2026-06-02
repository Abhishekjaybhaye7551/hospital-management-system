# Getting Started

## Quick Start Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The application will automatically open in your browser at `http://localhost:3000`.

### 3. Login
Use the demo credentials:
- **Email**: admin@hospital.com
- **Password**: password123

## Project Overview

This is a comprehensive Hospital Management System Frontend with 10 main modules:

### Modules
1. **Dashboard** - Overview with statistics and charts
2. **Patient Management** - Patient records and profiles
3. **Doctor Management** - Doctor directory
4. **Appointment Management** - Booking and scheduling
5. **Billing & Payments** - Invoice and payment management
6. **Pharmacy** - Medicine inventory
7. **Laboratory** - Lab tests and results
8. **Bed & Ward Management** - Bed occupancy and patient admission
9. **Staff Management** - Staff directory and schedules
10. **Admin Settings** - System configuration (in development)

## Key Features

✅ **Responsive Design** - Works on desktop, tablet, and mobile
✅ **Dark Mode** - Toggle between light and dark themes
✅ **Authentication** - Secure login with JWT
✅ **Data Tables** - Sortable and filterable tables
✅ **Charts & Analytics** - Real-time data visualization
✅ **Form Validation** - React Hook Form + Zod
✅ **Modal Dialogs** - Clean CRUD operations
✅ **Toast Notifications** - Real-time feedback
✅ **API Integration** - Ready for backend integration
✅ **Mock Data** - Pre-loaded sample data

## Navigation

### Sidebar Menu
- Dashboard
- Patients
- Doctors
- Appointments
- Billing & Payments
- Pharmacy
- Laboratory
- Bed & Ward Management
- Staff Management

### Top Navigation
- Search bar
- Notifications
- User profile dropdown
- Dark mode toggle

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## File Structure

```
src/
├── App.jsx                 # Main app component
├── main.jsx               # Entry point
├── components/
│   ├── common/            # Reusable components
│   ├── dashboard/         # Dashboard components
│   └── forms/             # Form components
├── pages/                 # Page components (10 modules)
├── layouts/               # Layout wrappers
├── hooks/                 # Custom hooks
├── services/              # API services
├── store/                 # Redux store
├── data/                  # Mock data
├── utils/                 # Utility functions
└── styles/                # Global styles
```

## Mock Data

The application includes pre-loaded mock data:
- 4 sample patients
- 4 sample doctors
- 4 sample appointments
- 4 sample medicines
- 4 sample lab tests
- 5 beds across 4 wards
- 4 staff members

All data is stored in `src/data/mockData.js`

## Customization

### Change Colors
Edit `tailwind.config.js` to modify the color scheme:
```javascript
colors: {
  primary: { /* your colors */ },
  teal: { /* your colors */ },
}
```

### Add New Pages
1. Create page component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add menu item in `src/components/common/Sidebar.jsx`

### Connect to Backend API
Update API endpoints in `src/services/api.js`:
```javascript
const API_BASE_URL = 'your-backend-api-url'
```

## Debugging

### Enable Redux DevTools
The Redux store is configured to work with Redux DevTools browser extension.

### Network Requests
Open browser DevTools (F12) → Network tab to see API requests.

### Console Logging
Check the browser console for any errors or warnings.

## Common Issues

**Q: Port 3000 is already in use**
A: Change the port in `vite.config.js`:
```javascript
server: {
  port: 3001, // Your port
}
```

**Q: Module not found error**
A: Run `npm install` to install dependencies.

**Q: Styles not loading**
A: Make sure Tailwind CSS is properly imported in `src/styles/index.css`.

## Performance Tips

- Use React Query for efficient data fetching
- Enable compression in production
- Optimize images and assets
- Use code splitting for routes
- Monitor bundle size: `npm run build -- --analyze`

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Next Steps

1. ✅ Explore all modules
2. ✅ Modify mock data
3. ✅ Customize colors and styling
4. ✅ Connect to backend API
5. ✅ Deploy to production

## Production Build

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## Support

For issues or questions, check the README.md file or create an issue on GitHub.

---

Happy coding! 🚀
