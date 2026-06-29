# Smart GST Calculator
URL link : https://smart-gst-calculator-seven.vercel.app/#calculator

**Free Online GST Calculator for India** — Calculate GST instantly with accurate CGST, SGST, and IGST breakdowns.

---

## Overview

Smart GST Calculator is a modern, production-ready web application that helps users in India calculate Goods and Services Tax (GST) quickly and accurately. It supports both **exclusive** and **inclusive** GST modes and provides a full tax breakdown including CGST, SGST, and IGST.

The project follows a clean **MERN-style architecture** with a React frontend and Express backend, designed to be beginner-friendly and easy to extend.

---

## Features

- **Instant GST Calculation** — Exclusive and inclusive modes
- **All Standard GST Slabs** — 0%, 3%, 5%, 12%, 18%, 28%
- **Tax Breakdown** — Base Amount, GST, CGST, SGST, IGST, Total
- **Calculation History** — Last 5 calculations saved in browser
- **GST Guide** — Educational cards explaining GST concepts
- **FAQ Section** — 5 commonly asked GST questions
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Accessible UI** — Labels, focus states, keyboard-friendly
- **SEO Optimized** — Meta title and description
- **Express Health API** — `GET /api/health` for backend monitoring

---

## Folder Structure

```
smart-gst-calculator/
├── frontend/                 # React + Vite client
│   ├── public/               # Static assets
│   ├── src/
│   │   ├── assets/           # Images, icons, fonts
│   │   ├── components/       # Reusable UI components
│   │   │   ├── Header/
│   │   │   ├── Calculator/
│   │   │   ├── Common/
│   │   │   ├── Info/
│   │   │   └── Footer/
│   │   ├── pages/            # Page-level views
│   │   ├── hooks/            # Custom React hooks
│   │   ├── utils/            # Business logic & helpers
│   │   ├── constants/        # App-wide constants
│   │   └── styles/           # Global CSS
│   ├── index.html
│   └── package.json
│
├── backend/                  # Express API server
│   ├── config/               # Environment config
│   ├── controllers/          # Route handlers
│   ├── routes/               # API routes
│   ├── middleware/           # Error & 404 handlers
│   ├── services/             # Future business logic
│   ├── utils/                # Response helpers
│   ├── app.js
│   └── server.js
│
└── README.md
```

---

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### Clone the repository

```bash
git clone <your-repo-url>
cd smart-gst-calculator
```

---

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Run Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

The API will be available at [http://localhost:5000](http://localhost:5000).

### Health Check

```bash
curl http://localhost:5000/api/health
```

Response:

```json
{
  "success": true,
  "message": "Backend running successfully"
}
```

## Future Scope

- MongoDB integration for persistent calculation history
- User authentication and saved profiles
- PDF invoice generation
- Multi-language support (Hindi, regional languages)
- GST rate auto-update from government API
- Dark mode theme
- PWA support for offline use

---

## Developer

**Mayank Jhariya**

Built for [Digital Heroes](https://digitalheroesco.com)

---

## License

MIT License — feel free to use this project for learning and development.
