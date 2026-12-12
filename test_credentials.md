 # Test credentials (preview, Emergent-managed Clerk dev instance)

All test users: password `DrwTest-12345!` (+clerk_test emails; verification code is always `424242`). Roles are set in the preview `users` collection (env "preview").

| Role | Email |
|---|---|
| admin | drw.admin+clerk_test@example.com |
| Manager | drw.manager+clerk_test@example.com |
| Supervisor | drw.supervisor+clerk_test@example.com |
| Consultant | drw.consultant+clerk_test@example.com |
| Umum | drw.umum+clerk_test@example.com |

Real owner admin: drw.skincare.indonesia1@gmail.com (ADMIN_EMAIL). They sign up themselves on /daftar.html (Google or email); there's no password stored here.

Headless browsers are blocked by Clerk's bot check on password sign-in. Use a sign-in ticket instead (Backend API `/sign_in_tokens`, then `Clerk.client.signIn.create({strategy:'ticket', ticket})` + `Clerk.setActive`).
