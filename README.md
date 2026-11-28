# Smart Community Waste Tracker Management System 🌱

**Team Name:** INNOVATORS CREW  
**Academic Domain:** College Design Thinking & IoT Project  
**Target Deployment:** [https://innovators-crew-waste-tracker.vercel.app](https://innovators-crew-waste-tracker.vercel.app)  

---

## 📖 Project Overview

The **Smart Community Waste Tracker Management System** is an IoT-based environmental technology platform engineered to modernize civic waste monitoring. Utilizing an **ESP32 microcontroller** integrated with acoustic ranging, infrared obstacle sensing, chemical methane detection, and satellite GPS triangulation, the system eliminates blind inspection cycles and enables predictive, data-driven sanitation dispatching.

This web application serves as the complete, professional, public-facing digital showcase for our college Design Thinking project.

> [!NOTE]
> **Frontend-Only Architecture:** This website is strictly built with **React.js, HTML5, CSS3, and JavaScript**. It has zero server-side dependencies, no Java/Spring Boot backends, no databases, and no external authentication requirements. All telemetry dashboards run on locally stored, realistic simulation datasets.

---

## 🎨 Design Philosophy & Color Palette

Built to evoke modern environmental technology startups with clean aesthetics and high legibility:
- **Pastel Sage Green** (`#4F7965`, `#A4C3B2`, `#EBF4F0`): Primary eco-tech branding and accent tones.
- **Soft Mint Green** (`#86C7A8`, `#D8F3DC`): Positive status and active state indicators.
- **Cream & Off-White** (`#FAF9F6`, `#FFFFFF`): Clean, calming light backgrounds.
- **Pastel Sky Blue** (`#D2E4ED`, `#3D6F82`): Telemetry data cards and tag badges.
- **Strictly Light Mode:** Zero dark mode, zero neon colors, zero cluttered layouts.

---

## 🗺️ Website Structure (10 Complete Pages)

1. **Home (`/`)**: Hero section featuring actual breadboard prototype photographs, problem statement comparison, core pillars, and sample dashboard preview.
2. **About Project (`/about`)**: Detailed breakdown of project objectives, community benefits, sensor modalities, and hardware photos.
3. **Design Thinking (`/design-thinking`)**: Comprehensive interactive walkthrough of the 5 stages: **Empathize → Define → Ideate → Prototype → Test**.
4. **Innovation Journey (`/journey`)**: The chronological story of INNOVATORS CREW from problem discovery to final integration and testing.
5. **Hardware & Components (`/hardware`)**: Technical showcase of all 10 components with photos, principles, and the Bill of Materials (BOM) cost table in INR.
6. **How It Works (`/how-it-works`)**: Four-step hardware workflow, interactive SVG data flow diagram, and mathematical fill-level formula calculator.
7. **Interactive Dashboard (`/dashboard`)**: Full simulated management console with Active Fleet cards, telemetry charts, system push alerts, and sample GPS campus map.
8. **Technology Stack (`/technology`)**: Hardware components and software frameworks (including original Java / Spring Boot architecture context).
9. **Project Gallery (`/gallery`)**: Filterable photo gallery with full-screen lightbox viewing for actual prototype hardware and UI screenshots.
10. **Our Team (`/team`)**: Team INNOVATORS CREW mission statement, vision, values, and editable member cards.

---

## 🛠️ Hardware Prototype Bill of Materials (BOM)

| S.No. | Component Name | Role / Category | Qty | Est. Unit Price (INR) | Est. Total Price (INR) |
|:---:|:---|:---|:---:|:---:|:---:|
| 1 | ESP32 Development Board (30-Pin) | Microcontroller / IoT Gateway | 1 | ₹520 | ₹520 |
| 2 | Ultrasonic Sensor (HC-SR04) | Non-contact Fill Level (40 kHz) | 1 | ₹110 | ₹110 |
| 3 | IR Obstacle Sensor (HW-201) | Chute Jam / Blockage Detection | 1 | ₹65 | ₹65 |
| 4 | u-blox NEO-6M GPS Module + Antenna | Satellite Geolocation | 1 | ₹480 | ₹480 |
| 5 | MQ-4 Methane Gas Sensor | CH4 Decomposition Gas Sensing | 1 | ₹190 | ₹190 |
| 6 | Micro Servo Motor (SG90) | Automated Lid/Flap Actuator | 1 | ₹130 | ₹130 |
| 7 | LED Indicators (Red & Green) | On-site Visual Diagnostics | 4 | ₹5 | ₹20 |
| 8 | Solderless Breadboard (830 Point) | Prototyping Platform | 1 | ₹120 | ₹120 |
| 9 | Multicolored DuPont Jumper Leads | Interconnects | 1 bundle | ₹90 | ₹90 |
| 10 | 5V 2A Regulated Power Supply & Cable | Power Distribution | 1 | ₹220 | ₹220 |
| **Total** | **All 10 Prototype Components** | | **14 Units** | | **₹1,945** |

*Disclaimer: All prices are estimated indicative Indian market retail prices in INR compiled for academic prototyping analysis.*

---

## 💻 Local Development Setup

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- npm or pnpm

### Quick Start
```bash
# 1. Clone the repository
git clone https://github.com/innovators-crew/smart-waste-tracker.git
cd smart-waste-tracker

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```
Open your browser at `http://localhost:5173`.

---

## 🚀 Public Deployment to Vercel

The project is fully pre-configured for Vercel deployment with single-page application (SPA) rewrite rules defined in `vercel.json`.

### Option A: Via GitHub (Recommended)
1. Initialize Git and commit the project:
   ```bash
   git init
   git add .
   git commit -m "feat: complete Smart Community Waste Tracker website"
   ```
2. Push your repository to your GitHub account:
   ```bash
   git remote add origin https://github.com/<your-username>/smart-waste-tracker.git
   git branch -M main
   git push -u origin main
   ```
3. Go to [Vercel](https://vercel.com) and click **"Add New Project"**.
4. Import your `smart-waste-tracker` repository.
5. Vercel automatically detects the **Vite** framework:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
6. Click **Deploy**. Your website will be live at `https://innovators-crew-waste-tracker.vercel.app` (or your chosen project slug).

### Option B: Via Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## 👥 INNOVATORS CREW

- **Course:** College Design Thinking & IoT Project
- **Mission:** *"To develop practical technology-driven solutions that make communities cleaner, smarter and more sustainable."*
