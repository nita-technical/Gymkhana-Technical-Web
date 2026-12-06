# 🏛️ NIT Agartala Gymkhana Portal

A **static frontend website** for the **Gymkhana of NIT Agartala**, built to centralize information about clubs, executives, events, and campus activities.  
Designed **for students, by students**, the platform provides a clean, modern interface to improve student engagement across campus.

---

## 🚀 Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- Component-based architecture
- Responsive UI
- PWA-ready

> No backend, database, authentication, or environment variables are required. All content is bundled with the app.

---

## ✨ Features

- 🏠 **Landing Page** with Gymkhana overview
- 👥 **Executives Section** showcasing office bearers
- 🏢 **Clubs Directory**
  - Communities
  - Technical
  - Cultural
  - Sports
  - Others
- 📅 **Events** (announcements coming soon)
- 📝 **Blogs & Updates**
- 💬 **Host Event** / **Notice** links redirect to the official Gymkhana WhatsApp channel

---

## 🖼️ Screenshots

> 📌 All images are stored inside the `screenshots/` folder

### 🏠 Gymkhana Home Page
![Home Page](screenshots/home.png)

### 👥 Executives Section
![Executives Section](screenshots/executives.png)

### 🏢 Clubs Directory
![Clubs Directory](screenshots/clubs.png)

---

## 🛠️ Getting Started

```bash
cd gymkhana.NITA
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for production

```bash
npm run build
npm start
```

---

## 📂 Project Structure

```bash
gymkhana.NITA/
├── public/          # Static assets (logos, executive photos, icons)
├── src/
│   ├── app/         # Next.js App Router pages & layouts
│   ├── assets/      # Club logos and bundled images
│   ├── components/  # Reusable UI components
│   ├── content/     # Blog posts (Markdown)
│   ├── lib/         # Data, utilities, and helpers
│   └── screens/     # Full-screen states (loading, coming soon, 404)
└── package.json
```
