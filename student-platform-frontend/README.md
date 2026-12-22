# Academic Conference Management Platform

A comprehensive web-based platform for managing academic conferences, including paper submissions, peer reviews, scheduling, and attendee registrations.

## Features

### Admin Capabilities
- **Conference Management**: Create, schedule, and manage academic conferences
- **Paper Submissions**: Review and manage paper submissions from participants
- **Peer Review Coordination**: Assign reviewers and track review progress
- **Dashboard Analytics**: Overview of conferences, submissions, and user statistics
- **User Management**: Monitor participant registrations and activities

### Participant (User) Capabilities
- **Conference Discovery**: Browse and register for upcoming conferences
- **Paper Submission**: Submit research papers with abstracts and metadata
- **Submission Tracking**: Monitor review status and feedback
- **Registration Management**: Handle conference registrations and attendance

## Technology Stack

- **Frontend**: React 19 with Vite
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Authentication**: Context-based auth system with role management

## Getting Started

### Prerequisites
- Node.js (version 18 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd StudentPlatform
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

### Login Access
The platform supports two user roles:

1. **Admin Access**: 
   - Select "Admin" role on login
   - Full conference management capabilities
   - Access to admin dashboard with analytics

2. **Participant Access**:
   - Select "Participant" role on login  
   - Submit papers and register for conferences
   - Track submission status

### Demo Credentials
For demonstration purposes, any email and password combination will work. Simply:
- Choose your role (Admin/Participant)
- Enter any email and password
- Click "Sign In"

## Project Structure

```
src/
├── components/          # Reusable UI components
├── contexts/           # React contexts (AuthContext)
├── hooks/              # Custom React hooks
├── pages/              # Page components
│   ├── Login.jsx       # Authentication page
│   ├── AdminDashboard.jsx  # Admin interface
│   └── UserDashboard.jsx   # Participant interface
├── utils/              # Utility functions
├── App.jsx             # Main application component
└── main.jsx            # Application entry point
```

## Key Features Implemented

### Authentication System
- Role-based access control (Admin/User)
- Persistent login state using localStorage
- Protected routes with automatic redirection

### Admin Dashboard
- Overview statistics and metrics
- Conference management interface
- Paper submission review system
- Search and filter capabilities

### User Dashboard  
- Conference browsing and registration
- Paper submission workflow
- Submission status tracking
- Interactive submission forms

### Responsive Design
- Mobile-friendly interface
- Modern UI with Tailwind CSS
- Smooth transitions and hover effects
- Accessible design patterns

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run ESLint
npm run lint

# Preview production build
npm run preview
```

## Future Enhancements

- Real-time notifications
- File upload for paper PDFs
- Advanced review assignment algorithms
- Conference scheduling calendar
- Payment processing for registration fees
- Email notifications for updates
- Multi-language support
- Advanced analytics and reporting

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
