# React Dashboard Application

A modern React application featuring authentication, Material UI components, React Query for data management, and internationalization support.

## 🚀 Features

- **Authentication System**: Simple toggle-based login/logout with persistent state
- **Protected Routes**: Higher Order Component (HOC) pattern for route protection
- **Material UI**: Professional UI components with responsive design
- **React Query**: Efficient data fetching with caching and error handling
- **Internationalization**: i18n setup using react-i18next
- **JSON Server**: Mock backend for development
- **TypeScript**: Full type safety throughout the application

## 🛠 Tech Stack

- React 18
- TypeScript
- Material UI (MUI)
- React Router DOM
- React Query (TanStack Query)
- React i18next
- JSON Server
- Vite

## 📦 Installation

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Start the JSON server (in a separate terminal)
npm run json-server
```

## 🏗 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── layout/          # Layout components (Header, Sidebar)
│   └── ui/              # Generic UI components (StatsCard, LoadingSpinner)
├── context/             # React Context providers
├── hoc/                 # Higher Order Components
├── hooks/               # Custom React hooks
├── i18n/                # Internationalization setup
├── pages/               # Page components
├── services/            # API services and React Query setup
└── types/               # TypeScript type definitions
```

## 🎯 Key Components

### Authentication System
- **AuthContext**: Manages authentication state with localStorage persistence
- **requireAuth HOC**: Protects routes and redirects unauthorized users
- Simple toggle-based login/logout (no credentials required)

### Dashboard Features
- **Responsive Sidebar**: Collapsible navigation with hover effects
- **Stats Cards**: Animated cards displaying key metrics
- **React Query Integration**: Efficient data fetching with loading states
- **Error Handling**: Graceful error states with retry functionality

### Material UI Implementation
- **Custom Theme**: Primary blue (#1976d2) and secondary teal (#00897b)
- **Responsive Design**: Mobile-first approach with breakpoints
- **Hover Animations**: Smooth transitions and micro-interactions
- **Typography**: Consistent font system using Material UI typography

## 🔧 Custom Code vs Boilerplate

### Custom Written Code:
- All components in `src/components/`
- Authentication logic in `src/context/AuthContext.tsx`
- Higher Order Component in `src/hoc/requireAuth.tsx`
- Custom hooks in `src/hooks/`
- i18n configuration in `src/i18n/`
- API services and React Query setup
- Page components with business logic
- TypeScript interfaces and types
- JSON server configuration

### Boilerplate/Generated Code:
- Vite configuration files
- TypeScript configuration files
- ESLint configuration
- Package.json dependencies list
- Basic HTML template

## 🌐 API Integration

The app uses JSON Server for mock API endpoints:
- `GET /dashboard` - Dashboard statistics
- `GET /analytics` - Analytics data
- `GET /users` - User management data

## 🎨 UI Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Dark/Light Theme Ready**: Material UI theme system implemented
- **Hover Effects**: Interactive sidebar navigation with color transitions
- **Loading States**: Skeleton loaders and spinners
- **Error Boundaries**: Graceful error handling throughout the app

## 🚀 Deployment

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 📱 Mobile Support

The application is fully responsive with:
- Collapsible sidebar for mobile devices
- Touch-friendly navigation
- Optimized layouts for different screen sizes
- Mobile-first CSS approach

## 🔮 Future Enhancements

- Additional language support
- Real authentication system integration
- Advanced data visualization components
- User management features
- Role-based access control

---

Built with ❤️ using React, Material UI, and modern web technologies.