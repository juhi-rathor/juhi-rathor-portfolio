# 🚀 Juhi Rathor | Full-Stack Developer Portfolio

<div align="center">

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Nodemailer](https://img.shields.io/badge/Nodemailer-007ACC?style=for-the-badge&logo=gmail&logoColor=white)

<br />

**A modern, responsive, full-stack personal portfolio showcasing web engineering projects, technical skills, and seamless contact integration.**

[Explore Live Demo](https://juhi-rathor.github.io/juhi-rathor-portfolio/) &bull; [Report Bug](https://github.com/juhi-rathor/juhi-rathor-portfolio/issues) &bull; [Request Feature](https://github.com/juhi-rathor/juhi-rathor-portfolio/issues)

</div>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Project Architecture](#-project-architecture)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running Locally](#running-locally)
- [API Endpoints](#-api-endpoints)
- [Featured Projects](#-featured-projects)
- [Connect With Me](#-connect-with-me)
- [License](#-license)

---

## 🌟 Overview

This repository contains the source code for **Juhi Rathor's** full-stack portfolio. Designed with a sleek, futuristic deep-blue glassmorphic theme and high-performance animations, it highlights full-stack capabilities with real-time backend communication, automated email dispatches via **Nodemailer**, and cloud persistence with **MongoDB Atlas**.

---

## ✨ Key Features

- **🎨 Modern Bluish Aesthetic:** Customized glassmorphism, neon ambient background glows, and Tailwind CSS v4 styling with custom color tokens.
- **⚡ Dynamic Typewriter Animations:** Engaging hero section rotating through key engineering domains with a blinking caret.
- **📂 Interactive Project Showcase:** Project cards with category filter tabs (Full-Stack, React, Utility) and direct 1-click live demo links.
- **📬 Full-Stack Contact System:**
  - Real-time form submission directly to the Express backend.
  - Formatted HTML email dispatches to personal inbox using **Nodemailer**.
  - Direct message persistence to **MongoDB Atlas**.
  - Client-side error and status feedback handling.
- **📄 Instant Resume Access:** 1-click download button for `/resume.pdf` in the sticky navigation bar.
- **📱 Fully Responsive:** Flawlessly adapted for mobile, tablet, laptop, and ultra-wide screens.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Design Tokens:** Single cohesive `index.css` with `@theme` custom palette & keyframe animations
- **Monogram & Assets:** Custom SVG favicon and responsive portrait integration

### Backend
- **Runtime:** [Node.js](https://nodejs.org/) (ES Modules)
- **Server:** [Express.js](https://expressjs.com/)
- **Database:** [MongoDB Atlas](https://www.mongodb.com/atlas) with [Mongoose](https://mongoosejs.com/)
- **Email Service:** [Nodemailer](https://nodemailer.com/) (Gmail SMTP Integration)
- **Security & Config:** CORS, Dotenv, DNS resolution fallbacks

---

## 📁 Project Architecture

```text
juhi-rathor-portfolio/
├── backend/
│   ├── models/
│   │   └── Message.js         # Mongoose schema for contact messages
│   ├── .env.example           # Example environment variables template
│   ├── package.json           # Backend dependencies and scripts
│   └── server.js              # Express app, Nodemailer transporter & MongoDB connection
├── frontend/
│   ├── public/
│   │   ├── favicon.svg        # Brand JR monogram favicon
│   │   └── resume.pdf         # Downloadable resume file
│   ├── src/
│   │   ├── assets/
│   │   │   └── profile.jpg    # Portrait photo
│   │   ├── components/
│   │   │   ├── About.jsx      # Hero section, stats & skills breakdown
│   │   │   ├── Contact.jsx    # Contact form & social icon buttons
│   │   │   ├── Navbar.jsx     # Sticky header with glassmorphism & navigation
│   │   │   └── Projects.jsx   # Filterable project showcase cards
│   │   ├── App.jsx            # Main app composition
│   │   ├── index.css          # Tailwind CSS v4 theme & animation definitions
│   │   └── main.jsx           # React DOM root entry
│   ├── index.html             # Document metadata & fonts
│   ├── package.json           # Frontend dependencies and Vite configuration
│   └── vite.config.js         # Vite build configuration
├── .gitignore                 # Excludes node_modules, .env secrets, and builds
├── package.json               # Root package with Concurrently dev runner
└── README.md                  # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed on your machine:
- **Node.js** (v18.0.0 or higher recommended)
- **npm** (v9.0.0 or higher)
- **Git**

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/juhi-rathor/juhi-rathor-portfolio.git
   cd juhi-rathor-portfolio
   ```

2. **Install Root, Backend, and Frontend Dependencies:**
   ```bash
   # Install root concurrently tool
   npm install

   # Install backend dependencies
   npm install --prefix backend

   # Install frontend dependencies
   npm install --prefix frontend
   ```

### Environment Variables

Create a `.env` file inside the `backend/` directory:

```bash
cp backend/.env.example backend/.env
```

Add your credentials inside `backend/.env`:

```env
PORT=5000

# MongoDB Connection
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority

# Nodemailer Gmail Credentials
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_16_char_google_app_password
EMAIL_TO=your_email@gmail.com
```

> [!NOTE]
> To generate a 16-character Google App Password, visit your Google Account > **Security** > **2-Step Verification** > **App passwords**.

### Running Locally

Run both frontend and backend concurrently with a single command from the root directory:

```bash
npm run dev
```

- **Frontend Client:** [http://localhost:5173](http://localhost:5173)
- **Backend API:** [http://localhost:5000](http://localhost:5000)

Alternatively, run them separately in different terminal tabs:
```bash
# Run backend only
npm run server

# Run frontend only
npm run client
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | API status and available endpoints summary |
| `GET` | `/api/health` | Health check route reporting database and email status |
| `POST` | `/api/contact` | Submits contact form, saves to MongoDB, and dispatches Nodemailer email |

### Sample Contact Request Body:
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "Full-Stack Opportunity",
  "message": "Hi Juhi, I loved your portfolio and would like to discuss a role."
}
```

---

## 💻 Featured Projects

| Project | Description | Live Demo |
| :--- | :--- | :---: |
| **Style Snap** | Virtual styling platform with dynamic photo previews and curated styles. | [Live Demo](https://juhi-rathor.github.io/style-snap/) |
| **Foodano** | High-conversion food delivery web platform with responsive menu browsing. | [Live Demo](https://foodwebsitebyjuhi.netlify.app/) |
| **Currency Converter** | Real-time foreign exchange converter featuring live FX rate APIs. | [Live Demo](https://juhi-rathor.github.io/currency-converter/) |

---

## 📬 Connect With Me

- **Email:** [iamjuhirathor@gmail.com](mailto:iamjuhirathor@gmail.com)
- **GitHub:** [@juhi-rathor](https://github.com/juhi-rathor)
- **LinkedIn:** [Juhi Rathor](http://www.linkedin.com/in/juhi-rathor)
- **Hashnode:** [@juhi-rathor](https://hashnode.com/@juhi-rathor)
- **X (Twitter):** [@juhi_rathor](https://x.com/juhi_rathor)

---

## 📄 License

This project is licensed under the [ISC License](LICENSE). Feel free to use it as inspiration for your own portfolio!

<div align="center">
  <sub>Built with ❤️ by Juhi Rathor</sub>
</div>
