# Muthu Suresh N — Portfolio

React + Vite + Tailwind CSS v4 + Framer Motion. Deploys to Vercel, with a serverless contact-form function.

```powershell
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Editing content

Everything shown on the site lives in `src/data/`:

| File | What it holds |
|---|---|
| `profile.js` | Name, links, resume path, photo, availability, About copy, nav |
| `experience.js` | Internships (Cenizas first) |
| `projects.js` | Projects, filters, screenshots, GitHub / live links |
| `skills.js` | Skill categories and logos |
| `devops.js` | Cloud/DevOps groups, pipeline stages, hands-on repos |
| `achievements.js` | Achievements and certifications |
| `education.js` | Academic timeline |
| `learning.js` | "Currently learning" cards |

A value set to `null` (dates, links, photo) is **hidden** on the site, never faked. Search for `TODO` to find all of them.

## Before you deploy

1. **Resume**: `public/Muthu_Suresh_N_Resume.pdf` (replace this file to update it).
2. **Photo**: put it at `public/images/profile.jpg` and set `photo: '/images/profile.jpg'` in `profile.js`.
3. **Cenizas**: add your internship dates, confirm the tech stack, list the real CRM modules, and add screenshots (`public/images/projects/…`).
4. **Screenshots** for the other projects: set `cover` and `screenshots` in `projects.js`. WebP at about 1600px wide works well.
5. **Links**: add the repo or live URLs you have for the Complaint Tracker, Faculty Substitution and Lead Generation projects. Also add your LeetCode URL.

## Contact form (SMTP)

`api/contact.js` validates the message and sends it to your inbox over SMTP with nodemailer. Set these in Vercel → Project → Settings → Environment Variables. To test locally, put them in a `.env` file; `npm run dev` serves `/api/contact` too.

| Key | Value |
|---|---|
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | `nmuthusuresh2024@gmail.com` |
| `SMTP_PASS` | Gmail **App Password**: turn on 2-Step Verification, then create one at https://myaccount.google.com/apppasswords |
| `CONTACT_TO_EMAIL` | `nmuthusuresh2024@gmail.com` |

Replies go straight to the visitor, because the email's Reply-To is their address.

## Deploy

Import the folder or repo into Vercel (framework: Vite). `vercel.json` already routes every page to the app, so `/projects/:slug` and the 404 page work. After deploying, add the `og:url` / canonical tags in `index.html`.
