# PROSMART ESTATE - Real Estate Management System

## 1. Project Overview

**Project Name:** PROSMART ESTATE
**Project Type:** MERN Stack Web Application (Real Estate Management Platform)  
**Core Functionality:** A comprehensive real estate platform connecting property owners/agents with renters/clients, managed by administrators  
**Target Users:** Property Owners, SPA Agents, Real Estate Agents, Renters/Clients, Administrators

---

## 2. UI/UX Specification

### 2.1 Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| Primary Gold | `#D4AF37` | Primary buttons, active states, highlights |
| Dark Gold | `#B8860B` | Hover states, secondary accents |
| Light Gold | `#F5E6C8` | Background accents, cards |
| Pure White | `#FFFFFF` | Main backgrounds, cards |
| Off White | `#F8F8F8` | Secondary backgrounds |
| Primary Black | `#000000` | Text, headers, primary elements |
| Dark Gray | `#333333` | Secondary text |
| Medium Gray | `#666666` | Placeholder text |
| Light Gray | `#E5E5E5` | Borders, dividers |
| Success Green | `#28A745` | Approved status, success messages |
| Warning Orange | `#FFA500` | Pending status, warnings |
| Error Red | `#DC3545` | Rejected status, errors |

### 2.2 Typography

| Element | Font Family | Size | Weight |
|---------|-------------|------|--------|
| Logo/Brand | 'Playfair Display', serif | 32px | 700 |
| H1 | 'Playfair Display', serif | 36px | 600 |
| H2 | 'Playfair Display', serif | 28px | 600 |
| H3 | 'Playfair Display', serif | 22px | 500 |
| Body | 'Inter', sans-serif | 16px | 400 |
| Button | 'Inter', sans-serif | 14px | 600 |
| Small | 'Inter', sans-serif | 12px | 400 |

### 2.3 Spacing System

- Base unit: 8px
- XS: 4px, SM: 8px, MD: 16px, LG: 24px, XL: 32px, XXL: 48px

### 2.4 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

---

## 3. Page Structure & Routes

### 3.1 Public Routes (No Auth Required)

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | LandingPage | Entry point with login/register |
| `/login` | LoginPage | User authentication |
| `/register` | RegisterPage | User registration with role selection |
| `/register/owner` | OwnerRegisterPage | Owner/SPA/Agent registration |
| `/register/client` | ClientRegisterPage | Renter/Client registration |

### 3.2 Owner/SPA/Agent Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/owner/dashboard` | OwnerDashboard | Status cards, notifications |
| `/owner/add-unit` | AddUnitPage | Add new property unit |
| `/owner/units` | UnitStatusPage | View unit statuses |
| `/owner/units/:id/edit` | EditUnitPage | Edit rejected unit |
| `/owner/bookings` | OwnerBookingsPage | View bookings & contracts |

### 3.3 Renter/Client Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/client/dashboard` | ClientDashboard | Search, filters, saved units |
| `/client/search` | SearchResultsPage | Search results with filters |
| `/client/unit/:id` | UnitDetailPage | View unit details |
| `/client/inquiry/:unitId` | InquiryPage | Submit inquiry |
| `/client/bookings` | ClientBookingsPage | Viewing schedules |
| `/client/contract/:bookingId` | ContractPage | View/sign contract |

### 3.4 Admin Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/admin/dashboard` | AdminDashboard | KPIs, quick actions |
| `/admin/units` | UnitApprovalPage | Approve/reject units |
| `/admin/inquiries` | InquiryManagementPage | Manage inquiries |
| `/admin/scheduling` | AdminSchedulingPage | Calendar view, assignments |
| `/admin/contracts` | ContractManagementPage | Contract management |
| `/admin/records` | RecordsArchivePage | Searchable records |
| `/admin/reports` | ReportsPage | Generate reports |

---

## 4. Component Specifications

### 4.1 Shared Components

- **Navbar** - Role-based navigation
- **Sidebar** - Dashboard navigation
- **StatusBadge** - Shows pending/approved/rejected
- **ProtectedRoute** - Role-based access control
- **LoadingSpinner** - Loading state
- **NotificationPanel** - System notifications
- **UnitCard** - Property display card
- **SearchBar** - Global search
- **FilterPanel** - Search filters

### 4.2 Form Components

- **Input** - Text input with validation
- **Select** - Dropdown selection
- **FileUpload** - Document/photo upload
- **DatePicker** - Date selection
- **TextArea** - Multi-line input

---

## 5. Functionality Specification

### 5.1 Authentication

- JWT-based authentication
- Role-based access control (RBAC)
- Token storage in localStorage
- Auto-logout on token expiration

### 5.2 Owner Features

- Registration with document upload
- Dashboard with status cards
- Add/Edit units
- View booking status
- Contract acknowledgment
- System notifications only

### 5.3 Client Features

- Registration with preferences
- Search and filter units
- Save favorite units
- Submit inquiries
- View scheduling
- Accept/Sign contracts
- System messages to admin

### 5.4 Admin Features

- Unit approval workflow
- Inquiry management
- Booking scheduling
- Contract generation
- Records archive
- Report generation

---

## 6. State Management

- React Context for auth state
- React Context for notifications
- Local state for forms
- Mock API responses for demo

---

## 7. Acceptance Criteria

### 7.1 Visual Checkpoints

- [ ] Landing page displays gold/white/black theme
- [ ] Login/Register forms are styled correctly
- [ ] Role selection works properly
- [ ] Dashboard displays correct cards per role
- [ ] Navigation changes based on role
- [ ] Status badges show correct colors
- [ ] Responsive design works on all breakpoints
- [ ] Forms have proper validation feedback

### 7.2 Functional Checkpoints

- [ ] User can register as owner or client
- [ ] User can login with correct credentials
- [ ] Dashboard shows role-appropriate content
- [ ] Units can be added and status tracked
- [ ] Search and filter work correctly
- [ ] Inquiry submission works
- [ ] Contract view/sign works for clients
- [ ] Admin can approve/reject units

---

## 8. Technical Stack

### Frontend
- React 18
- React Router v6
- CSS3 with CSS Variables
- Fetch API for HTTP requests

### Backend (Mock)
- Mock JSON data
- Simulated API delays
- Local storage for persistence

---

## 9. File Structure

```
PROSMART/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   └── dashboard/
│   ├── context/
│   ├── pages/
│   │   ├── public/
│   │   ├── owner/
│   │   ├── client/
│   │   └── admin/
│   ├── styles/
│   ├── utils/
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

