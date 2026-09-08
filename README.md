# 🚀 Resumind - AI Resume Analyzer & Feedback Platform

**Resumind** is a modern, AI-powered web application built to analyze resumes, provide detailed feedback, score ATS compatibility, and deliver actionable optimization insights for job seekers.

---

## 🌐 Live Demo

Check out the live application hosted on Puter:
👉 **[Resumind - Live App](https://puter.com/app/jsm-ai-resume-analyzer-cm3p)**

---

## ✨ Features

- 📄 **Resume Preview & Analysis**: Instant side-by-side view of the original resume alongside AI-generated review cards.
- 🎯 **ATS Compatibility Scoring**: Detailed evaluation and breakdown of how well the resume performs through Applicant Tracking Systems.
- 🔎 **User Search & Filtering**: Fast and real-time keyword search and category filtering for easily navigating feedback records.
- 📥 **Multi-Page PDF Export**: Export comprehensive feedback reports into crisp, high-resolution multi-page PDF documents.
- 📱 **Fully Responsive UI**: Seamlessly designed layout optimized for desktops, tablets, and mobile devices.

---

## 🛠️ Tech Stack

- **Frontend Framework**: [React](https://react.dev/) / [React Router](https://reactrouter.com/) (Remix-style data loading)
- **Styling & UI**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State & Backend Integration**: [Puter API / Puter Store](https://puter.com/) (KV Storage & File System)
- **PDF Generation**: [html2canvas-pro](https://github.com/niklasvh/html2canvas) & [jsPDF](https://github.com/parallax/jsPDF)
- **Build Tool**: [Vite](https://vitejs.dev/)

---

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js (v18 or higher) installed on your system.

### Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/YasminMuhamad/ai-resume-analyzer](https://github.com/YasminMuhamad/ai-resume-analyzer)
   cd ai-resume-analyzer
1. **Install dependencies:**

```bash
npm install
```
### Start the development server:

```bash
npm run dev
```
Open your browser and navigate to http://localhost:5173.

## 📦 Building for Production
To build the application for production deployment:
```bash
npm run build
```
The compiled output will be generated in the dist or build directory ready for hosting on Puter.com or any static hosting platform.
