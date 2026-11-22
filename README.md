# AgroGuide – Smart Pesticide Usage Advisory and Organic Farming Awareness System
### 🌾 3rd Semester Engineering Community Project

**AgroGuide** is a modern, responsive, bilingual web application designed specifically for Indian farmers (with a primary focus on Karnataka agriculture). It empowers farmers to understand safe, scientific pesticide usage, avoid dangerous unverified chemical mixtures, adopt eco-friendly organic farming alternatives, and access essential advisory services in simple, natural Kannada or English.

---

## 🌟 Key Features

1. **Home Dashboard**
   - Welcomes farmers by name with dynamic greeting.
   - Agriculture "Tip of the Day" and critical pesticide safety alerts.
   - Quick access cards for all 10 core agriculture features.
   - Supported crop counts, organic methods, and safety guideline statistics.

2. **Farmer Profile Management**
   - Farmer Name, Village, District (all 31 Karnataka districts supported).
   - Preferred language selection (Kannada / English).
   - Multi-crop selection (Rice, Ragi, Maize, Cotton, Tomato, Chilli, Sugarcane, Coconut).
   - Profile completion progress meter with automatic browser persistence (`localStorage` & API).

3. **Bilingual Crop Selection & Detail View**
   - Supported crops: **Rice (ಭತ್ತ)**, **Ragi (ರಾಗಿ)**, **Maize (ಮೆಕ್ಕೆಜೋಳ)**, **Cotton (ಹತ್ತಿ)**, **Tomato (ಟೊಮೇಟೊ)**, **Chilli (ಮೆಣಸಿನಕಾಯಿ)**, **Sugarcane (ಕಬ್ಬು)**, **Coconut (ತೆಂಗು)**.
   - Search bar and seasonal filters (Kharif, Rabi, Year-round, Perennial).
   - Deep-dive view per crop: Soil type, Water requirement, Optimal temperature, Symptoms of key pests, Cultural control, Biological control, and Chemical thresholds.

4. **Safe Pesticide Usage Advisory**
   - Interactive 3-step crop & pest selector.
   - Central Insecticide Board compliant active ingredient information.
   - Clear precautionary steps and Mandatory PPE guidelines (Gloves, Mask, Goggles, Rubber Boots).
   - Safe storage and empty container disposal instructions.
   - **Safety Warnings**: Strictly emphasizes following manufacturer product labels, never exceeding dosage, and never combining unverified chemicals.

5. **Organic Farming Awareness Hub**
   - Comprehensive guides for **Vermicompost**, **Compost**, **Jeevamrutha**, and **Neem-based** pest repellents (NSKE 5%, Neem cake).
   - Crop rotation, intercropping, green manuring, and biological inputs (Trichoderma, Pseudomonas).
   - Educational breakdown of soil health and economic benefits of organic cultivation.

6. **Crop Disease Identification & IPM**
   - Common disease symptoms, visual markers, and prevention.
   - Integrated Pest Management (IPM) suggestions.
   - **Prominent Disclaimer**: Clearly notes that image-based recommendations are for educational awareness and are not a substitute for formal agricultural laboratory confirmation.

7. **Weather Advisory & Precautions**
   - Authentic 5-day regional Karnataka weather forecast (clearly marked as prototype sample data).
   - Crucial actionable precautions:
     - **Rain Alert**: When to stop foliar spray and fertilizer application to prevent runoff.
     - **Humidity Alert**: Warnings for fungal diseases (Blast, Blight).
     - **Wind Alert**: High wind precautions to avoid chemical drift.

8. **Kannada and English Language Support**
   - Instant language toggle switch with Kannada as default (`kn`).
   - Authentic, farmer-friendly Kannada agricultural vocabulary throughout all 14 pages and components.

9. **Voice Assistant (Text-to-Speech)**
   - Speaker button on every advisory card, tip, and crop detail.
   - Utilizes native Web Speech API (`SpeechSynthesis`) with `kn-IN` and `en-IN` voice modulation and animated listening feedback.

10. **Farmer Learning Center**
    - Categorized articles (Organic Farming, Pesticide Safety, Crop Management).
    - Interactive reading progress tracking.
    - 11+ Frequently Asked Questions (FAQs) addressing practical farming queries.

11. **Expert Contact & Query Submission**
    - Farmer question submission form with real-time field validation.
    - Automatic pre-fill of farmer profile credentials.
    - Submissions stored on the backend and cached locally with status tracking (*Pending / Answered*).

12. **Admin Dashboard & Content Management**
    - Secure Admin gate (`admin` / `admin123`).
    - Real-time statistics: Total inquiries, pending farmer queries, active crops, articles.
    - Management modules to add/edit articles, update crop data, and answer farmer questions.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, React Router DOM v6
- **Styling**: Tailwind CSS 3 (Forest Green `#15803d`, Leaf Green `#16a34a`, and Emerald palette)
- **Icons**: `@heroicons/react`
- **Text-to-Speech**: HTML5 Web Speech Synthesis API
- **Backend**: Node.js & Express
- **Middleware**: CORS, Body-Parser
- **Data Layer**: In-memory repository with local storage fallback for standalone prototype demonstration.

---

## 📁 Project Folder Structure

```
agroguide/
├── backend/
│   ├── data/
│   │   ├── articles.js        # Educational articles & safety guides
│   │   ├── crops.js           # Comprehensive crop and pest database
│   │   ├── diseases.js        # Crop diseases, symptoms, and IPM
│   │   ├── organic.js         # Organic recipes, vermicompost, Jeevamrutha
│   │   ├── pesticides.js      # Active ingredients, PPE, and safety warnings
│   │   └── weather.js         # Sample Karnataka weather and precautions
│   ├── routes/
│   │   ├── admin.js           # Admin authentication (/api/admin/login)
│   │   ├── articles.js        # Article CRUD routes
│   │   ├── crops.js           # Crop query endpoints
│   │   ├── diseases.js        # Disease info routes
│   │   ├── farmers.js         # Farmer profile management
│   │   ├── organic.js         # Organic farming content endpoint
│   │   ├── pesticides.js      # Chemical safety advisory endpoints
│   │   ├── questions.js       # Farmer question submission & admin review
│   │   └── weather.js         # Weather advisory endpoints
│   ├── package.json
│   └── server.js              # Express server on port 5000
├── frontend/
│   ├── dist/                  # Production build output
│   ├── src/
│   │   ├── components/
│   │   │   ├── Card.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── LanguageSwitcher.jsx
│   │   │   ├── Layout.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Toast.jsx
│   │   │   └── VoiceButton.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   ├── FarmerContext.jsx
│   │   │   └── LanguageContext.jsx
│   │   ├── i18n/
│   │   │   ├── en.js          # Complete English translation catalog
│   │   │   └── kn.js          # Complete Kannada translation catalog
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   │   ├── AdminDashboard.jsx
│   │   │   │   ├── ManageContent.jsx
│   │   │   │   ├── ManageCrops.jsx
│   │   │   │   └── ViewQuestions.jsx
│   │   │   ├── CropDetail.jsx
│   │   │   ├── CropDisease.jsx
│   │   │   ├── CropSelection.jsx
│   │   │   ├── ExpertContact.jsx
│   │   │   ├── FarmerProfile.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── LearningCenter.jsx
│   │   │   ├── OrganicFarming.jsx
│   │   │   ├── PesticideAdvisory.jsx
│   │   │   └── WeatherAdvisory.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── package.json               # Root scripts
├── start-agroguide.bat        # Windows 1-click startup batch script
├── test-all.js                # Integration test suite (11/11 endpoints)
└── README.md
```

---

## 🚀 Execution & Startup Instructions

### Option 1: Quick Launch (Windows)
Double-click `start-agroguide.bat` in the project root. This automatically opens two terminal windows:
1. Backend on port `5000`
2. Frontend on port `5173`

### Option 2: Manual Terminal Commands

#### Step 1: Start the Backend Server
```bash
cd "c:\Users\Chetankumar\OneDrive\Apps\Mr NK\agroguide\backend"
node server.js
```
*Backend runs on: `http://localhost:5000`*

#### Step 2: Start the React Frontend
In a second terminal:
```bash
cd "c:\Users\Chetankumar\OneDrive\Apps\Mr NK\agroguide\frontend"
npm run dev
```
*Frontend runs on: `http://localhost:5173`*

#### Step 3: Run Full Automated Integration Test
```bash
cd "c:\Users\Chetankumar\OneDrive\Apps\Mr NK\agroguide"
node test-all.js
```

---

## 🔐 Admin Credentials for Demonstration

- **Username**: `admin`
- **Password**: `admin123`
- Direct Link: `http://localhost:5173/admin`

---

## ✅ Successfully Tested Features

1. **Bilingual Switcher**: Instant transition between Kannada (default) and English without page reload.
2. **Voice Assistant**: Text-to-speech tested with Web Speech API for Kannada and English text blocks.
3. **Pesticide Safety Advisory**: Step-by-step workflow tested for all 8 crops, displaying active ingredient, PPE requirements, and label warnings.
4. **Organic Awareness**: All 5 modules (Vermicompost, Compost, Neem recipes, Soil health, Benefits) render with rich instructions.
5. **Crop Selection & Detail**: Filter by season and search query tested with deep links (`/crops/:cropId`).
6. **Form Validation**: Farmer profile and expert question submissions validate required fields and persist state across page reloads.
7. **Weather Precautions**: Visual alerts for rain, humidity, and wind precautions render clearly with disclaimer flags.
8. **Admin Interface**: Login gate, statistics overview, article management, and question response workflows tested.
9. **Zero-Error Production Build**: Vite compiled 447 modules into minified assets with zero warnings or broken imports.
10. **Backend API Suite**: 11/11 endpoints passed automated HTTP integration tests.

---

## 📌 Demonstration Notes & Limitations

- **Weather Data**: The application deliberately features authentic seasonal Karnataka sample data and displays a disclaimer banner indicating that an external weather API key can be attached for live GPS feeds.
- **Pesticide Safety Notice**: Per central agricultural guidelines, the application displays active ingredients, toxicity colors, and PPE rules, while always directing farmers to follow manufacturer product labels rather than dispensing arbitrary chemical concentrations.

