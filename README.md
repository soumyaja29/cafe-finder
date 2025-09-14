# Cafe Finder

**Cafe Finder** is a web application that allows users to find **nearby restaurants, cafes, and hotels** by entering the name of an **airport, train station, or bus station**. The app uses **OpenStreetMap APIs** and displays results on an interactive map with a modern, responsive UI.

---


---

## 🎨 Theme

The app uses a modern color palette:

- **Dark**: `#19183B` (header/footer)  
- **Medium**: `#708993` (buttons, borders)  
- **Light**: `#A1C2BD` (cards, panels)  
- **Accent**: `#E7F2EF` (background, highlights)

---

## 🛠 Features

- Search nearby restaurants, cafes, and hotels using **airport/train/bus station names**
- Select search radius (1 km, 3 km, 5 km, 10 km)
- Interactive map with markers for origin and nearby places
- Responsive design for desktop and mobile
- Modern, clean UI with cards, shadows, and hover effects
- Uses **OpenStreetMap Nominatim API** for geocoding and **Overpass API** for nearby place queries

---

## 🖥 Tech Stack

**Frontend**:  
- React.js  
- Vite  
- Leaflet.js (interactive maps)  
- CSS for styling  

**Backend**:  
- Node.js + Express.js  
- OpenStreetMap Nominatim API (geocoding)  
- Overpass API (fetch nearby restaurants, cafes, and hotels)  

---

## ⚡ Getting Started

### 1. Clone the repository

```bash
cd backend
npm install
copy .env.example .env  # Windows PowerShell
npm start
cd frontend
npm install
npm run dev
cafe-finder/
├─ backend/        # Node.js + Express API
│   ├─ index.js
│   ├─ package.json
│   └─ .env.example
├─ frontend/       # React frontend with map & UI
│   ├─ package.json
│   ├─ vite.config.js
│   └─ src/
│       ├─ main.jsx
│       ├─ App.jsx
│       ├─ styles.css
│       └─ components/
│           ├─ SearchBar.jsx
│           └─ MapView.jsx
└─ README.md

git clone https://github.com/<YOUR_USERNAME>/cafe-finder.git
cd cafe-finder
