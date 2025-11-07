# Admin Setup Instructions - Step by Step

## Quick Start Guide

### Step 1: Create Admin User (Do This First)

1. Go to your Supabase Dashboard
2. Navigate to **Authentication > Users**
3. Click **"Add user"** button
4. Enter:
   - **Email:** admin@rentamaid247.com (or your preferred email)
   - **Password:** Create a strong password (min 6 characters)
5. Click **"Create user"**
6. Copy the user ID (UUID) - you'll need this next

### Step 2: Add User to Admin Table

1. In Supabase Dashboard, go to **SQL Editor**
2. Run this SQL query (replace `user_uuid` with the actual UUID from step 1):

```sql
INSERT INTO admin_users (id, email, full_name)
VALUES ('user_uuid_here', 'admin@rentamaid247.com', 'Admin User')
ON CONFLICT DO NOTHING;
```

Example:
```sql
INSERT INTO admin_users (id, email, full_name)
VALUES ('123e4567-e89b-12d3-a456-426614174000', 'admin@rentamaid247.com', 'Admin User')
ON CONFLICT DO NOTHING;
```

### Step 3: Apply Database Migration

1. In Supabase Dashboard, go to **SQL Editor**
2. Open the file: `supabase/migrations/001_create_rentamaid247_schema.sql`
3. Copy all the SQL content
4. Paste it into the SQL Editor
5. Click **"Run"** button
6. Wait for completion - you should see all tables created

### Step 4: Access Admin Panel

1. Start your development server (if not running):
   ```bash
   npm run dev
   ```

2. Open in browser:
   ```
   http://localhost:5173/admin
   ```

3. Login with credentials from Step 1:
   - Email: admin@rentamaid247.com
   - Password: Your chosen password

4. You should now see the Admin Panel dashboard

## What Gets Created

### Database Tables
✓ admin_users - Admin account records
✓ homepage_banner - Marketing banners
✓ services - Cleaning services (4 dummy services included)
✓ addon_services - Additional services (6 dummy addons included)
✓ addon_settings - Configuration (free addons set to 2)
✓ form_fields - Booking form fields (7 fields included)
✓ bookings - Customer bookings
✓ contact_submissions - Contact form submissions
✓ static_pages - About & Contact pages (pre-populated)

### Dummy Data
✓ 4 Services with descriptions, images, prices
✓ 6 Add-on services with pricing
✓ 7 Booking form fields pre-configured
✓ 1 Homepage banner with image
✓ 2 Static pages (About & Contact) with content
✓ Addon settings (2 free addons per booking)

## Verify Everything Works

### Check 1: Database Tables Exist
1. Supabase Dashboard → SQL Editor
2. Run: `SELECT table_name FROM information_schema.tables WHERE table_schema='public';`
3. You should see all 8 tables listed

### Check 2: Dummy Data Exists
1. Supabase Dashboard → SQL Editor
2. Run: `SELECT * FROM services LIMIT 5;`
3. You should see 4 services with details

### Check 3: Admin User Created
1. Supabase Dashboard → SQL Editor
2. Run: `SELECT * FROM admin_users;`
3. You should see your admin user record

### Check 4: Admin Login Works
1. Navigate to http://localhost:5173/admin
2. Click "Sign In to Admin Panel"
3. Enter your admin email and password
4. Click Sign In
5. You should be redirected to Admin Panel dashboard

## Troubleshooting

### "Invalid email or password" Error
- Double-check the exact email and password you created
- Try resetting password in Supabase Authentication
- Verify admin user was added to admin_users table

### Tables Not Showing
- Make sure you ran the complete migration SQL
- Check Supabase Dashboard > SQL Query logs for errors
- Refresh the page after running migration

### Admin Link Not Showing in Header
- Log out and log back in
- Clear browser cache (Ctrl+Shift+Delete)
- Check that user ID matches in auth.users and admin_users

### Can't Run Migration
- Check that you're in the correct Supabase project
- Verify you have admin permissions
- Copy-paste the entire migration file - don't split it up

## Production Deployment

When deploying to production:

1. Create admin user in production Supabase project
2. Run the migration in production database
3. Deploy React app to your hosting (Vercel, Netlify, etc.)
4. Update environment variables for production Supabase URLs
5. Access admin panel at `https://yourdomain.com/admin`

## Important Security Notes

- Never share your admin password
- Admin login is required to access `/admin` route
- Only users in admin_users table can access admin panel
- All admin actions are protected by database-level RLS
- Passwords are hashed and never exposed

## File Locations

Key files you may need:

| File | Purpose |
|------|---------|
| `supabase/migrations/001_create_rentamaid247_schema.sql` | Main database migration with all tables and dummy data |
| `src/components/admin/AdminLogin.tsx` | Admin login page at /admin |
| `src/components/admin/AdminPanel.tsx` | Main admin dashboard |
| `src/contexts/AuthContext.tsx` | Authentication logic |
| `src/App.tsx` | App routing including /admin route |

## Admin Panel Features

Once logged in, you can:

1. **Services Management** - Add, edit, delete services
2. **Add-ons Management** - Configure additional services
3. **Form Fields** - Customize booking form fields
4. **Bookings** - View and manage customer bookings
5. **Contact Submissions** - View customer inquiries
6. **Static Pages** - Edit About and Contact pages
7. **Banners** - Manage homepage banners

## Need Help?

Check these resources:
- Database errors: Supabase Dashboard > Logs
- Auth issues: Supabase Dashboard > Authentication > Logs
- React errors: Browser Console (F12)
- Build errors: Terminal output when running `npm run dev`

That's it! You now have a fully functional cleaning services booking platform with admin management system.
