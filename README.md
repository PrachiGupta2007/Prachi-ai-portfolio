# Prachi Gupta — Personal Portfolio Website

A modern, responsive, and authentic portfolio website tailored for **Prachi Gupta**, a B.Tech CSE (AI & ML) student at **GLA University, Mathura**, presenting her as an **aspiring AI Engineer**.

---

## 🚀 Features

- **Dark Minimalist AI Aesthetic**: Deep obsidian background (`#080c14`), subtle cyan/indigo/purple glowing accents, glassmorphic cards, and high-readability typography.
- **Interactive Neural Network Canvas**: Custom HTML5 canvas constellation animation reacting gently to mouse movement.
- **Authentic Student Positioning**: Tailored for a 2nd-year AI/ML student learning and building through practical projects without inflated claims or fake percentage metrics.
- **Realistic Skill Status Indicators**: Transparent proficiency focus tags (`Building With`, `Comfortable`, `Currently Learning`, `Exploring`).
- **Interactive Sales Analytical Dashboard Showcase**: Live KPI cards, monthly revenue bar charts, category breakdown gauges, and Python/Pandas transformation pipelines.
- **Learning Journey Roadmap**: Structured progression path (*Learning → Building → Improving → AI Engineering*).
- **Currently Exploring**: Cards highlighting Machine Learning, AI concepts, Data Analytics, Python optimization, and AI engineering architecture.
- **Connect Section**: Configurable LinkedIn & GitHub links with copy helpers and contact form.
- **Centralized Configuration**: All links, text, skills, and projects can be edited in a single file: `src/data/portfolioData.js`.

---

## 🛠️ Tech Stack

- **React 18**
- **Vite**
- **Tailwind CSS**
- **Lucide React Icons**

---

## 📁 Project Structure

```
prachi-portfolio/
├── index.html                   # HTML template with SEO metadata & Google fonts
├── package.json                 # Dependencies and build scripts
├── tailwind.config.js           # Custom colors, glows, animations
├── vite.config.js               # Vite config
├── src/
│   ├── main.jsx                 # React root
│   ├── App.jsx                  # Main application structure
│   ├── index.css                # Global styles, glassmorphic utilities & animations
│   ├── data/
│   │   └── portfolioData.js     # ⭐ CENTRAL CONFIGURATION (Update links & content here)
│   └── components/
│       ├── Navbar.jsx           # Sticky glassmorphic navbar with smooth scrolling
│       ├── Hero.jsx             # Hero with dynamic headline and snapshot cards
│       ├── NeuralCanvas.jsx     # Canvas neural network particle animation
│       ├── About.jsx            # Academic background & philosophy at GLA University
│       ├── Skills.jsx           # Categorized skills with proficiency badges
│       ├── FeaturedProject.jsx  # Sales Analytics Dashboard showcase
│       ├── DashboardMockup.jsx  # Interactive rich dashboard preview mockup
│       ├── LearningJourney.jsx  # Visual timeline roadmap
│       ├── Exploring.jsx        # Current research & learning areas
│       ├── Contact.jsx          # Professional LinkedIn & connect section
│       ├── Footer.jsx           # Copyright & attribution
│       └── Icons.jsx            # Custom SVG brand icons
```

---

## ⚡ Quick Start

### 1. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) (or the port indicated in terminal) in your browser.

### 2. Build for Production
```bash
npm run build
```
Generates an optimized production bundle in the `dist/` directory.

### 3. Preview Production Build
```bash
npm run preview
```

---

## ⚙️ How to Customize Your Information

Open `src/data/portfolioData.js` to update any of your personal details:

1. **LinkedIn & GitHub Links**:
   ```javascript
   socialLinks: {
     linkedin: "https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME",
     github: "https://github.com/YOUR_GITHUB_USERNAME",
   }
   ```

2. **Project Links**:
   ```javascript
   links: {
     liveDemo: "https://your-dashboard-demo.vercel.app",
     github: "https://github.com/YOUR_GITHUB_USERNAME/sales-analytics-dashboard",
   }
   ```

3. **Skills & Categories**:
   Add or modify skills and assign status: `"Building With"`, `"Comfortable"`, `"Currently Learning"`, or `"Exploring"`.

---

## 🌐 Free Deployment Options

- **Vercel**: Import your GitHub repository, choose `Vite` preset, and click **Deploy**.
- **Netlify**: Drag and drop the `dist/` folder or connect via GitHub.
- **GitHub Pages**: Build with `npm run build` and publish the `dist` branch.

---

© 2026 Prachi Gupta • GLA University, Mathura
