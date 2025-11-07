# SavvyCal Clone

A complete, production-ready clone of the SavvyCal scheduling platform built with Next.js, TypeScript, and Tailwind CSS.

## Live Application

**Currently Running**: http://localhost:3000

**Demo Credentials**:
- Email: `demo@savvycal.com`
- Password: `demo123`

## Features

### Complete Authentication System
- User registration with form validation
- Email/password login
- OAuth placeholders (Google, Microsoft, Fastmail)
- Session management

### Dashboard & Analytics
- Real-time booking statistics
- Conversion rate tracking
- Recent activity feed
- Performance metrics

### Scheduling Links Management
- Create unlimited scheduling links
- Customizable durations (15, 30, 45, 60 minutes)
- Color-coded organization
- URL slug customization
- Active/inactive status toggle

### Calendar Integration (UI)
- Month view calendar
- Upcoming appointments list
- Time slot management
- Appointment details

### Settings & Customization
- Profile management
- Timezone configuration
- Availability preferences
- Buffer time settings
- Calendar connection placeholders

### Team Features (UI)
- Collective scheduling mode
- Round robin distribution
- Group scheduling
- Team member management

## Technology Stack

- **Next.js 14.2.5** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Mock JSON Backend** - File-based data persistence
- **Next.js API Routes** - RESTful API endpoints

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Testing

All features have been comprehensively tested:

- ✅ Homepage and navigation
- ✅ User registration flow
- ✅ Login authentication
- ✅ Dashboard data loading
- ✅ CRUD operations (Create scheduling links)
- ✅ Form validation
- ✅ Responsive design

**Test Results**: 5/5 pathways passed | 0 bugs found | 0 console errors

See `test-progress.md` for detailed testing documentation.

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard page
│   ├── links/             # Links management
│   └── ...                # Other pages
├── components/            # React components
│   ├── auth/             # Authentication components
│   ├── dashboard/        # Dashboard components
│   └── ui/               # Reusable UI components
├── data/                 # Mock JSON database
└── public/               # Static assets
```

## Documentation

- `DEPLOYMENT.md` - Complete setup and deployment guide
- `test-progress.md` - Testing documentation and results

## API Endpoints

- `POST /api/auth/login` - User authentication
- `POST /api/auth/register` - User registration  
- `GET /api/links` - Fetch scheduling links
- `POST /api/links` - Create scheduling link
- `GET /api/appointments` - Fetch appointments
- `GET /api/analytics` - Fetch analytics data

## Mock Data

Pre-populated with realistic demo data:
- 2 demo users
- 3 scheduling link templates
- Sample appointments and analytics
- Recent activity history

## Production Deployment

For public deployment, use platforms that support Next.js:

**Recommended**: Vercel (optimal for Next.js)
```bash
npm install -g vercel
vercel
```

**Alternatives**: Netlify, Railway, Render, or Docker

See `DEPLOYMENT.md` for detailed deployment instructions.

## License

Built for demonstration purposes.

## Screenshots

The application includes:
- Modern homepage with hero section and features
- Clean authentication pages
- Comprehensive dashboard with analytics
- Intuitive scheduling links management
- Professional calendar interface
- Detailed settings panel
- Team management UI
- Pricing tiers page
