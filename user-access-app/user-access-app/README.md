# User Access App

A cross-platform Expo app for onboarding, Supabase email/password authentication, password recovery, and database-backed customer/admin routing.

## 1. Requirements
- Node.js LTS
- VS Code
- Expo Go on a phone (optional)
- A Supabase project

## 2. Install
Open this folder in VS Code, then run:

```bash
npm install
```

## 3. Configure Supabase
1. Create a project at https://supabase.com.
2. Open Project Settings > API.
3. Copy the Project URL and anon/public key.
4. Copy `.env.example` to `.env`.
5. Fill in `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`.
6. In Supabase SQL Editor, run the complete `supabase/schema.sql` script.

Never put the Supabase service-role key in this app.

## 4. Run
```bash
npx expo start
```
- Press `w` for web.
- Scan the QR code with Expo Go for Android/iOS.
- Or run `npm run android` / `npm run ios` where the platform tooling is installed.

## 5. Admin access
New registrations are always customers. To grant admin access:
1. Register the intended admin account.
2. In Supabase Dashboard > Authentication > Users, copy that user's UUID.
3. Run this in SQL Editor, replacing the placeholder:
```sql
update public.profiles
set role = 'admin'
where id = 'PASTE-USER-UUID-HERE';
```
4. Sign out and sign in again.

Do not add a public admin registration option. The role must be assigned by a trusted operator.

## Notes
- Email confirmation settings are controlled in Supabase Authentication.
- Password reset emails require your Supabase email configuration.
- This starter includes the access/authentication foundation and role-specific landing screens. Add product, cart, orders, and admin management modules as separate features.
