# Paediatric Doctor – Clinic Website

A single-page clinic website for a paediatrician, inspired by the structure and style of [consult.drthngyongxian.com](https://consult.drthngyongxian.com/), built with **React** and **Vite**.

## Structure

- **Header** – Sticky nav with doctor name and links (Our expertise, Our doctor, Contact)
- **Hero** – Tagline, headline on paediatric care, intro, “Make an appointment” / “Our expertise”, highlight bullets
- **Our expertise** – Grid of care areas (well-child visits, vaccinations, developmental assessment, acute illness, allergies & asthma, newborn care)
- **Our doctor** – Credentials, languages, bio, “Make an appointment” CTA
- **Areas we focus on** – List of conditions and services
- **What you can expect** – Value propositions (child-friendly approach, evidence-based care, continuity, partnership with parents)
- **CTA block** – “Concerned about your child’s health?” with appointment button
- **FAQ** – Insurance, conditions treated, when to see a paediatrician, referral, first visit
- **Contact** – Appointment form (name, email, mobile, message), quick links, clinic details, social
- **Footer** – Copyright

## Tech stack

- React 18
- Vite 5
- Plain CSS (no UI library)

## Run locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (e.g. `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Customise

1. **Doctor & clinic** – In `src/App.jsx`, replace `Dr. Handayani`, credentials (e.g. MBBS, MRCPCH), languages, and bio.
2. **Contact** – Update phone number, clinic name and address, and social links in the Contact section.
3. **Page title** – In `index.html`, set the `<title>` to the doctor’s name and clinic.
4. **Content** – Adjust expertise items, capabilities, value props, and FAQ answers as needed.
5. **Styling** – Tweak `src/index.css` (CSS variables) and `src/App.css` for colours and layout.
