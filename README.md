# RentaMaid247 - Professional Cleaning Services Website

A full-featured cleaning services website with comprehensive admin panel built with React, TypeScript, Tailwind CSS, and Supabase.

## Features

### Public Features
- **Dynamic Homepage Banner**: Eye-catching banner with customizable image, title, and description
- **Services Showcase**: Display all services with images, prices, and descriptions
- **Service Details**: Detailed view with features, benefits, gallery, pricing breakdown
- **Booking System**: Dynamic form builder with multiple field types including address with location detection
- **Add-on Services**: Configurable free add-ons per booking
- **Static Pages**: About Us and Contact Us pages
- **Contact Form**: Direct contact submission system
- **No Registration Required**: Customers can book services without creating an account

### Admin Panel Features
- **Homepage Banner Management**: Update banner image, title, and description
- **Services Management**: Full CRUD operations for services with features, benefits, and galleries
- **Add-ons Management**: Manage add-on services and configure free add-on count
- **Form Builder**: Create custom booking forms with 8 field types:
  - Text
  - Number
  - Email
  - Mobile
  - Dropdown
  - Multi-select
  - Paragraph
  - Address (with current location detection)
- **Bookings Management**: View all bookings and update their status
- **Contact Submissions**: View and manage all contact form submissions
- **Static Pages Editor**: Edit About Us and Contact Us page content

## Database Schema

The application uses Supabase with the following tables:
- `homepage_banner`: Banner content management
- `services`: Main services with features and pricing
- `addon_services`: Additional services offered
- `addon_settings`: Global settings for free add-ons
- `form_fields`: Dynamic form builder fields
- `bookings`: Customer booking records
- `contact_submissions`: Contact form submissions
- `static_pages`: Editable static page content
- `admin_users`: Admin authentication

## Setup Instructions

### 1. Database Setup

The database migration file is located at:
```
supabase/migrations/001_create_rentamaid247_schema.sql
```

To apply the migration to your Supabase project:
1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Copy and paste the contents of the migration file
4. Execute the SQL

### 2. Environment Variables

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Get these values from your Supabase project settings under API.

### 3. Create Admin User

After running the migration, you need to create an admin user:

1. Sign up a user through Supabase Authentication (via Dashboard or API)
2. Add the user to the `admin_users` table:

```sql
INSERT INTO admin_users (id, email, full_name)
VALUES ('user-uuid-from-auth', 'admin@example.com', 'Admin Name');
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Run Development Server

```bash
npm run dev
```

### 6. Build for Production

```bash
npm run build
```

## Usage Guide

### For Customers

1. **Browse Services**: View all available cleaning services on the homepage
2. **View Details**: Click any service card to see full details
3. **Book Service**: Click "Book This Service" and fill out the booking form
4. **Select Add-ons**: Choose from available add-on services (first N are free based on admin settings)
5. **Submit Booking**: Complete the form and submit your booking
6. **Contact**: Use the Contact Us page for general inquiries

### For Admins

1. **Login**: Click "Admin Panel" in the header (visible after login) or navigate to `/admin`
2. **Manage Banner**: Update homepage banner image, title, and description
3. **Manage Services**:
   - Add new services with pricing, features, and benefits
   - Upload multiple gallery images
   - Set sort order for display
   - Activate/deactivate services
4. **Manage Add-ons**:
   - Create add-on services
   - Set prices
   - Configure how many add-ons are free per booking
5. **Build Forms**:
   - Add custom fields to the booking form
   - Set required fields
   - Add dropdown/multi-select options
   - Reorder fields
6. **View Bookings**:
   - See all customer bookings
   - Update booking status (pending, confirmed, completed, cancelled)
   - View detailed booking information
7. **Manage Contacts**:
   - View all contact form submissions
   - Mark as read or responded
8. **Edit Pages**:
   - Update About Us content
   - Update Contact Us content

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Icons**: Lucide React
- **Build Tool**: Vite

## Security Features

- Row Level Security (RLS) enabled on all tables
- Admin-only access for management operations
- Public read access for necessary data
- Secure authentication with Supabase Auth
- No exposed admin credentials

## Project Structure

```
src/
├── components/
│   ├── admin/           # Admin panel components
│   ├── Header.tsx       # Site header with navigation
│   ├── Footer.tsx       # Site footer
│   ├── HomePage.tsx     # Homepage with services
│   ├── ServiceDetail.tsx # Service detail view
│   ├── BookingForm.tsx  # Dynamic booking form
│   ├── StaticPage.tsx   # Static page renderer
│   └── ContactPage.tsx  # Contact form
├── contexts/
│   └── AuthContext.tsx  # Authentication context
├── lib/
│   └── supabase.ts     # Supabase client
├── types/
│   └── index.ts        # TypeScript types
├── App.tsx             # Main app component
└── main.tsx            # App entry point
```

## Default Data

The migration includes default data:
- Sample homepage banner with professional cleaning image
- Default add-on settings (2 free add-ons per booking)
- About Us and Contact Us page placeholders

## Customization

### Adding More Field Types
Edit `src/types/index.ts` to add new field types to the `FormField` interface.

### Styling
All components use Tailwind CSS. Customize colors and styles in `tailwind.config.js`.

### Images
Use Pexels or other stock photo services for professional cleaning service images.

## Support

For issues or questions, please contact the development team or refer to the documentation.

## License

Proprietary - All rights reserved
