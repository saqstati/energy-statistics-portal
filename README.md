## ⚡ Project: Energy Statistics Portal

**Energy Statistics Portal – Georgia Edition** is a web-based platform that aggregates and visualizes key energy data for Georgia. Through a variety of interactive charts and dashboards, the portal enables users to explore trends in energy production, consumption, imports, and exports over time. Designed for policymakers, researchers, and the general public, it offers accessible, data-driven insights in a clean and intuitive format.

---

### ✨ Features

- 📊 Interactive data visualizations of Georgia’s energy statistics (including Sankey energy flow diagrams, stacked bars/areas, treemaps, and geographic power plant maps)
- 🧭 User-friendly dashboards, monthly statistics, household consumption breakdowns, and energy balance tables
- 💾 Lazy-loaded export options: download data and charts as PDF, Excel (`.xlsx`), JPG, and PNG
- 🌐 Bilingual interface (Georgian and English)
- 📱 Responsive design for desktop, tablet, and mobile

---

### 🛠️ Technologies Used

- ⚛️ **Frontend:** [React 18](https://react.dev/) & [React Router v7](https://reactrouter.com/)
- ⚡ **Build Tool:** [Vite 6](https://vite.dev/) (with route-level code splitting)
- 📈 **Charts & Visualization:** [Recharts](https://recharts.org/)
- 📄 **Data & Image Exports:** SheetJS (`xlsx`), [jsPDF](https://github.com/parallax/jsPDF) (`jspdf-autotable`), and [html2canvas](https://html2canvas.hertzen.com/)
- 🎨 **Styling:** [SCSS](https://sass-lang.com/)
- 🚀 **Deployment:** [Vercel](https://vercel.com/)

---

### 🔧 Getting Started

To run this project locally:

```bash
git clone https://github.com/saqstati/energy-statistics-portal.git
cd energy-statistics-portal
npm install
npm run dev
```

The development server starts at `http://localhost:3000`.

#### Optional Environment Variables

Create a `.env` file in the project root if you want to override the default backend API URL (`https://energy-api.geostat.ge`):

```env
VITE_API_URL=https://energy-api.geostat.ge
```

#### Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build optimized production bundles into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint checks across the codebase

---

### 🌍 Live Demo

🔗 [Visit Energy Statistics Portal](https://energy-portal-seven.vercel.app/)

---

### 🖼️ Screenshot

![Overview of the Energy Statistics Portal](overview.png)

---

### 👨‍💻 Author

[Saba Barbakadze – GitHub Profile](https://github.com/saba-bar95)
