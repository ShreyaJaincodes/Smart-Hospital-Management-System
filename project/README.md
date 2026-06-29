# MediCare — Hospital Management System

A modern, full-featured Hospital Management Dashboard built as a professional portfolio project. Manage patients, appointments, bed occupancy, and hospital operations with a clean, responsive UI.

![Dashboard Preview](./docs/screenshots/dashboard.png)

## Live Demo

> **[Live Demo](#)** — Deploy to Vercel/Netlify and add your URL here

## Features

### Dashboard
- Analytics cards: Total Patients, Active, Discharged, Critical, Doctors, Today's Appointments
- Interactive charts (Recharts): Patients by Department, Monthly Admissions, Status Distribution
- Real-time bed occupancy management

### Patient Management
- Full CRUD with validated forms (name, age, gender, phone, email, blood group, address, department, doctor, appointment, priority, status)
- Live search by name, phone, and email
- Filters: department, priority, status, gender
- Sorting: name, age, date added, priority
- Redesigned table with avatars, badges, and actions
- Dedicated patient detail page with medical history and notes
- Delete confirmation modal

### Authentication
- Supabase Auth: Login & Register pages
- Protected dashboard routes

### Reports
- Export patient reports as PDF (filtered by department/status)

### Settings
- Profile, theme, notifications, and account settings
- Complete dark/light mode support

### Additional Modules
- Patient Scanner (sensor simulation)
- Medicine Safety Checker
- Data Privacy overview
- Patient Kiosk (WhatsApp chat & voice assist)

## Tech Stack

| Category | Technology |
|----------|------------|
| Frontend | React 18, TypeScript, Vite |
| Styling | Tailwind CSS |
| Icons | React Icons, Lucide React |
| Charts | Recharts |
| Backend | Supabase (PostgreSQL + Auth) |
| PDF Export | jsPDF + jspdf-autotable |
| Notifications | React Hot Toast |
| Routing | React Router v6 |

## Project Structure

```
src/
├── components/       # Reusable UI & feature components
│   ├── ui/           # Button, Input, Modal, Badge, etc.
│   ├── layout/       # Sidebar, TopNav
│   ├── dashboard/    # Stats cards, charts
│   └── patients/     # Form, table, filters
├── pages/            # Route-level page components
├── layouts/          # Dashboard & auth layouts
├── hooks/            # useAuth, useTheme, usePatients, etc.
├── services/         # Supabase API layer
├── utils/            # Validation, formatters, constants
└── types/            # TypeScript interfaces
```

## Installation

### Prerequisites
- Node.js 18+
- A [Supabase](https://supabase.com) project

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the `project` directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run database migrations**

   Apply the SQL migrations in `supabase/migrations/` via the Supabase SQL editor or CLI.

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Build for production**
   ```bash
   npm run build
   ```

## Screenshots

| Dashboard | Patients |
|-----------|----------|
| ![Dashboard](./docs/screenshots/dashboard.png) | ![Patients](./docs/screenshots/patients.png) |

| Patient Detail | Reports |
|----------------|---------|
| ![Detail](./docs/screenshots/patient-detail.png) | ![Reports](./docs/screenshots/reports.png) |

> Add screenshots to `docs/screenshots/` after running the app locally.

## Future Enhancements

- [ ] Real-time notifications with Supabase Realtime
- [ ] Doctor schedule management
- [ ] Appointment booking calendar
- [ ] Role-based access control (admin, doctor, nurse)
- [ ] Multi-language support
- [ ] Email appointment reminders
- [ ] Integration with lab results API
- [ ] Mobile app with React Native

## License

MIT
