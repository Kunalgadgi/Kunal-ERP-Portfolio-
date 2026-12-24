# Kunal Gadgi — ERPNext Consultant Portfolio

A full Django + Bootstrap 5 portfolio website for an ERPNext consultant & website developer. All content is managed through Django Admin — no template editing needed to update the site.

**Live site:** _(add your deployed URL here)_

## Features

- Home page: hero, stats, skills, featured projects, experience timeline, testimonials, CTA
- About page: bio, experience timeline, technical arsenal, personal projects
- Portfolio / Projects page with detail pages, industry filter, image gallery
- Case Studies page
- Contact form (saves to DB + optional email notification)
- Resume/CV download
- Light/dark theme toggle
- Fully editable via Django Admin (Profile, Skills, Projects, Certifications, Experience, Blog, Testimonials)

## Tech Stack

- Python 3 / Django 6
- Bootstrap 5 + Bootstrap Icons (CDN)
- SQLite (default — swap for Postgres/MySQL in production)
- Whitenoise for static files
- Pillow for image uploads

## Personal Projects Featured

- [ERPNext UI Themes](https://github.com/Kunalgadgi/erpnext_ui_theme) — design system and theme engine for Frappe/ERPNext Desk (MIT)
- [SkyERP](https://github.com/Kunalgadgi/Skyerp) — whitelabel ERPNext app hiding extra fields for a clean UI
- [Metal Casting Foundry](https://github.com/Kunalgadgi/metal-casting-foundry) — Frappe/ERPNext module for heat, mould, scrap batch, and QC tracking
- [Bank Reconciliation](https://github.com/Kunalgadgi/bank-reco) — custom Frappe/ERPNext app for bank statement imports and reconciliation
- [GUI Registration System](https://github.com/Kunalgadgi/registraton-form) — registration system with database integration using Django ORM
- [University Admission Portal](https://github.com/Kunalgadgi/University-) — online university admission and application portal

## Setup

```bash
# 1. Create virtual environment
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Copy environment file and edit values
cp .env.example .env

# 4. Run migrations
python manage.py makemigrations
python manage.py migrate

# 5. Create an admin user
python manage.py createsuperuser

# 6. (Optional) Load sample demo data
python manage.py seed_data

# 7. Run the dev server
python manage.py runserver
```

Visit:

- Site: http://127.0.0.1:8000/
- Admin: http://127.0.0.1:8000/admin/

## Adding Your Content

Log in to `/admin/` and fill in, in this order:

1. **Profile** — name, title, about, photo, resume, stats, contact info, social links (only one entry allowed)
2. **Skill Categories** + **Skills** — e.g. "ERPNext Modules" with Accounts, Stock, Selling, Buying, HR, Manufacturing
3. **Certifications** — ERPNext/Frappe certificates
4. **Projects** — case studies (mark key ones "Featured" to show on the homepage)
5. **Work Experience** — career timeline
6. **Testimonials** — client feedback
7. **Blog Categories** + **Blog Posts** — articles and insights
8. **Contact Messages** — auto-populated from the contact form (read-only)

## Environment Variables (.env)

| Variable | Description |
|---|---|
| DJANGO_SECRET_KEY | Django secret key (generate a new one for production) |
| DJANGO_DEBUG | `True`/`False` |
| DJANGO_ALLOWED_HOSTS | Comma-separated allowed hosts |
| DJANGO_EMAIL_BACKEND | Use console backend for dev, SMTP for production |
| EMAIL_HOST / EMAIL_PORT / EMAIL_USE_TLS | SMTP server settings |
| EMAIL_HOST_USER / EMAIL_HOST_PASSWORD | SMTP credentials |
| DEFAULT_FROM_EMAIL / CONTACT_RECEIVER_EMAIL | Contact form email addresses |

To load `.env` automatically, install `python-decouple` or `django-environ` and wire it into `settings.py`, or export the vars in your shell/hosting platform.

## Project Structure

```
portfolio_project/          # Django project settings & root URLs
core/                        # Main app: models, views, admin, urls, forms
  management/commands/       # seed_data.py for demo content
templates/
  base.html                  # Global layout, navbar, footer
  core/                      # Page templates (home, about, projects, blog, contact...)
static/
  css/style.css              # Custom styling
  js/main.js                 # Interactivity (theme toggle, animations)
media/                       # Uploaded images/files (created at runtime)
requirements.txt
.env.example
manage.py
```

## Deployment Notes

- Set `DJANGO_DEBUG=False` and configure `DJANGO_ALLOWED_HOSTS` for production.
- Run `python manage.py collectstatic` before deploying (Whitenoise serves static files).
- Switch `DATABASES` in `settings.py` to Postgres/MySQL for production use.
- Use a real SMTP provider (Gmail App Password, SendGrid, Mailgun, etc.) for contact form emails.
- Common hosting options: Render, Railway, PythonAnywhere, DigitalOcean App Platform, or a VPS with Gunicorn + Nginx.

## Customization

- Colors/fonts: edit CSS variables at the top of `static/css/style.css` (`--primary`, `--accent`, etc.)
- Add more sections: create a new model in `core/models.py`, register it in `admin.py`, then add it to a view/template.
