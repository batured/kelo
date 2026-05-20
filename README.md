# Job Portal Pro

Production-style, MVC-based Job Portal built with:

- PHP 8+
- MySQL
- HTML5/CSS3/JavaScript
- Bootstrap 5

## Features Included

- 3 roles: Admin, Employer, Job Seeker
- Secure auth (register/login/logout, password hashing, CSRF, role guards)
- Role dashboards
- Job posting, listing, filtering, apply flow
- Admin moderation and analytics overview
- REST API endpoints (auth/jobs/applications/notifications/messages)
- Installer wizard
- Dark mode + responsive UI
- SEO basics (meta tags, OG tags, sitemap, robots)
- AJAX examples (live search, pagination, toasts)

## Quick Start

1. Copy project to web root (Apache/Nginx + PHP 8.1+).
2. Point web server root to `public/`.
3. Visit `/install` and complete setup.
4. Login with created admin or default seed admin (if enabled in installer).

## Default Routes

- `/` Home
- `/jobs` Jobs
- `/login` Login
- `/register` Register
- `/dashboard` Role dashboard
- `/admin/*` Admin area
- `/employer/*` Employer area
- `/jobseeker/*` Job seeker area

## Security Notes

- Passwords hashed with `password_hash`.
- SQL injection protection via prepared statements.
- CSRF token helper on forms and POST actions.
- Simple request rate limiting for auth endpoints.
- Upload validation (MIME + extension + size checks).

## Deployment

See `docs/DEPLOYMENT.md` and `docs/INSTALLATION.md`.

