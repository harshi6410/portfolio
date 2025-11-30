# Personal Portfolio — Harshith B R

This repository contains a modern, responsive personal portfolio built with **HTML, CSS, and JavaScript** (no frameworks).

## Project structure
```
index.html
about.html
projects.html
experience.html
resume.html
contact.html
style.css
script.js
assets/
  images/
  resume/Harshith_B_R_Resume.pdf
README.md
```

## Features
- Glassmorphism modern design, responsive across mobile/tablet/desktop
- Fixed navigation with scroll-spy highlighting
- Dark / Light mode toggle
- Typing animation on hero section
- Animated project cards and fade-in effects
- Multi-page structure: Home, About, Projects, Experience, Resume, Contact
- Contact form integrated with **EmailJS** (requires setup)
- Resume PDF available for download

## Colors & Fonts
- Primary Blue: `#007bff`
- Font: Poppins (Google Fonts)
- Icons: FontAwesome

## How to run locally
1. Clone or download the repository.
2. Open `index.html` in your browser (no server required).

## EmailJS Setup (Contact form)
To make the contact form work use EmailJS (https://www.emailjs.com):
1. Create an account and add an email service (e.g., Gmail).
2. Create an email template with variables: `from_name`, `reply_to`, `message`.
3. Copy your **User ID**, **Service ID**, and **Template ID**.
4. In `contact.html` replace `YOUR_EMAILJS_USER_ID` with your EmailJS user id (inside the inline script).
5. In `script.js` replace `YOUR_SERVICE_ID` and `YOUR_TEMPLATE_ID` with your values.
6. (Optional) Deploy to GitHub Pages / Netlify / Vercel.

## Deployment
- **GitHub Pages**: push to a repository, enable Pages (branch `main` / `gh-pages`), root folder.
- **Netlify / Vercel**: drag-and-drop the folder or connect repo; no build step required.

## Customize
- Replace images in `assets/images/` with your photos and project screenshots.
- Update resume at `assets/resume/Harshith_B_R_Resume.pdf`.

## Notes & Next steps
- The EmailJS placeholders must be filled for the contact form to send messages.
- You can enhance with AOS or your preferred animation library — currently uses lightweight custom animations.

---

If you'd like, I can:
- Replace placeholder images with generated hero/profile images (non-face-modifying versions).
- Create a production-ready resume PDF from the resume page.
- Add deploy scripts for Netlify/GitHub Actions.

