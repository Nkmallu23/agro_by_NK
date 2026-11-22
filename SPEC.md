# AgroGuide Project Specification

## Project Root
`c:\Users\Chetankumar\OneDrive\Apps\Mr NK\agroguide`

## CRITICAL: File Writing
- OneDrive blocks `mkdir` commands. Use ONLY the `write_file` tool to create files. It auto-creates parent directories.
- Do NOT use `run_command` with `mkdir` or `New-Item`.

## Architecture
- Frontend: React 18 + Vite + Tailwind CSS 3
- Backend: Express.js with in-memory data (no MongoDB dependency)
- Language: JavaScript (JSX for React)
- Routing: react-router-dom v6

## Color Scheme (Tailwind classes)
- Primary: `green-700` (#15803d), `green-600` (#16a34a)
- Light: `green-50` (#f0fdf4), `green-100` (#dcfce7)
- Accent: `emerald-500`, `lime-500`
- Background: white, `gray-50`
- Text: `gray-800`, `gray-600`
- Danger: `red-500`
- Warning: `amber-500`

## i18n Convention
- `useLanguage()` hook from `../context/LanguageContext`
- Returns `{ t, language, setLanguage, translations }`
- `t('key.subkey')` looks up dot-separated paths in the translation object
- Default language: `kn` (Kannada)
- Supported: `kn`, `en`

## Context APIs
1. `LanguageContext` - `useLanguage()` → `{ t, language, setLanguage }`
2. `FarmerContext` - `useFarmer()` → `{ farmer, updateFarmer, isProfileComplete }`
3. `AuthContext` - `useAuth()` → `{ isAdmin, login, logout }`

## Shared Component APIs
- `<Layout>` - wraps pages with Navbar + Sidebar + Footer
- `<Card title icon children className>` - reusable card
- `<Modal isOpen onClose title children>` - modal dialog
- `<LoadingSpinner />` - spinner
- `<SearchBar value onChange placeholder />` - search input
- `<VoiceButton text lang />` - TTS button
- `<LanguageSwitcher />` - toggle kn/en

## Route Structure
```
/                    → Home
/scanner             → SmartScanner (AI Smart Agricultural Scanner)
/scanner/:categoryId → SmartScanner (Direct Category Deep Link)
/profile             → FarmerProfile
/crops               → CropSelection
/crops/:cropId       → CropDetail (pesticide advisory)
/pesticide-advisory  → PesticideAdvisory
/organic-farming     → OrganicFarming
/crop-diseases       → CropDisease
/weather             → WeatherAdvisory
/learning            → LearningCenter
/expert-contact      → ExpertContact
/admin               → AdminDashboard
/admin/content       → ManageContent
/admin/crops         → ManageCrops
/admin/questions     → ViewQuestions
```

## Backend API Routes
```
GET    /api/crops           - List all crops
GET    /api/crops/:id       - Get crop detail with pests
GET    /api/pesticides/:cropId - Pesticide info for crop
GET    /api/organic         - Organic farming content
GET    /api/diseases        - Crop diseases
GET    /api/weather         - Sample weather data
GET    /api/articles        - Learning articles
POST   /api/farmers         - Save/update farmer profile
GET    /api/farmers/:id     - Get farmer profile
POST   /api/questions       - Submit expert question
GET    /api/questions       - List questions (admin)
DELETE /api/questions/:id   - Delete question (admin)
POST   /api/admin/login     - Admin login
GET    /api/scanner/config  - Scanner capabilities & AI configuration status
POST   /api/scanner/analyze - AI vision analysis for Plant, Soil, Fertilizer, Seed
```

## Port Configuration
- Backend: 5000
- Frontend: 5173 (Vite default)

## Package Versions
- react: ^18.2.0
- react-dom: ^18.2.0
- react-router-dom: ^6.20.0
- express: ^4.18.2
- cors: ^2.8.5
- tailwindcss: ^3.3.6
- @heroicons/react: ^2.0.18
- vite: ^5.0.0
- autoprefixer: ^10.4.16
- postcss: ^8.4.32

