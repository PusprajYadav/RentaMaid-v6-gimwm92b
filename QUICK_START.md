# Quick Start - Admin Panel Setup

## In 5 Minutes

### 1. Create Admin User (Supabase Dashboard)
- Go to **Authentication > Users**
- Click **"Add user"**
- Email: `admin@rentamaid247.com`
- Password: Your choice
- Copy the **User UUID**

### 2. Add to Admin Table (SQL Editor)
```sql
INSERT INTO admin_users (id, email, full_name)
VALUES ('YOUR_USER_UUID_HERE', 'admin@rentamaid247.com', 'Admin');
```

### 3. Run Migration (SQL Editor)
- Copy entire content from: `supabase/migrations/001_create_rentamaid247_schema.sql`
- Paste in SQL Editor
- Click **"Run"**
- Wait for completion ✓

### 4. Test Admin Login
```bash
npm run dev
# Open: http://localhost:5173/admin
# Login with admin@rentamaid247.com
```

**Done!** You now have a working admin panel.

---

## What You Get

✅ 4 cleaning services ready to customize
✅ 6 add-on services pre-configured
✅ 7 booking form fields set up
✅ Professional admin dashboard
✅ Full service management system
✅ Customer booking management
✅ Contact form integration

---

## Admin Features

### Services
- Add/edit/delete cleaning services
- Set pricing and monthly fees
- Upload images and description
- Manage features and benefits

### Add-ons
- Configure add-on services
- Set prices and availability
- Manage free addon limits per booking

### Bookings
- View all customer bookings
- Update booking status
- Track service requests

### Forms
- Customize booking form fields
- Add/remove/reorder fields
- Set required/optional fields

### Contact
- View customer inquiries
- Mark as read/responded
- Track communication

### Pages
- Edit About page
- Edit Contact page
- Manage homepage banner

---

## Key Files

| File | What It Does |
|------|---|
| `supabase/migrations/001_create_rentamaid247_schema.sql` | Database tables & dummy data |
| `src/components/admin/AdminLogin.tsx` | Admin login page at /admin |
| `src/components/admin/AdminPanel.tsx` | Admin dashboard interface |
| `src/contexts/AuthContext.tsx` | Authentication logic |
| `ADMIN_SETUP_INSTRUCTIONS.md` | Detailed setup guide |

---

## Troubleshooting

**Can't login?**
- Verify user exists in Supabase > Authentication
- Confirm UUID was added to admin_users table
- Check email and password are correct

**Tables not created?**
- Run entire migration file (don't split it)
- Check SQL Editor for error messages
- Verify you're in correct Supabase project

**Admin link not showing?**
- Log out and log back in
- Clear browser cache (Ctrl+Shift+Delete)
- Refresh the page

---

## Production Deployment

1. Repeat steps 1-3 in production Supabase
2. Deploy app to Vercel/Netlify/etc
3. Visit `https://yourdomain.com/admin`
4. Login with your admin credentials

---

## Admin Credentials Example

```
Email:    admin@rentamaid247.com
Password: YourChosenPassword123!
Login:    https://yourdomain.com/admin
```

**That's it!** You're ready to manage your cleaning business. 🎉
