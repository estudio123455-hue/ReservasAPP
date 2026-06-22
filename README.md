# Summit Air & Heating - HVAC Marketing Website

A high-converting, professional marketing website for a fictional HVAC company in Austin, Texas. Built as a portfolio demo to showcase premium web design for local service businesses.

## ✨ Features

- **Sticky Header**: Always-visible navigation with prominent call-to-action button
- **Hero Section**: Strong headline focused on customer problems with dual CTAs
- **Trust Signals**: Licensed & insured, Google reviews, same-day service, experience badges
- **Services Grid**: 6 service cards with icons and descriptions
- **Why Choose Us**: 4 key benefits with visual icons
- **Testimonials**: 3 realistic customer reviews with ratings
- **Service Area**: List of Austin-area neighborhoods served
- **Contact Form**: Quote request form with success state (no backend required)
- **Mobile-First**: Fully responsive design optimized for mobile traffic
- **Professional Design**: Deep blue + orange color palette, clean typography

## 🚀 Installation & Local Development

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   
   Visit `http://localhost:5173` (or the URL Vite indicates)

## 🌐 Deployment to Vercel

### Option 1: From Vercel Dashboard (recommended)

1. Go to [vercel.com](https://vercel.com) and sign in
2. Create a new project
3. Import your GitHub repository (or upload files manually)
4. Vercel will automatically detect it's a Vite project
5. Click "Deploy"

### Option 2: Using Vercel CLI

1. Install Vercel CLI (if you don't have it):
   ```bash
   npm install -g vercel
   ```

2. Run in the project folder:
   ```bash
   vercel
   ```

3. Follow the on-screen instructions

## 🎨 Design System

### Color Palette

- **Primary Blue**: Deep professional blue (#102a43 to #0a1929)
- **Accent Orange**: Warm, attention-grabbing orange (#f97316 to #c2410c)
- **Neutral Grays**: For backgrounds and text hierarchy

### Typography

- **Headings**: Montserrat (bold, professional)
- **Body**: Inter (clean, readable)

## 📱 Responsive Design

The site is built mobile-first with breakpoints at:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

## 🔧 Technologies

- **React 18** - UI Framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Google Fonts** - Typography (Montserrat & Inter)

## ♿ Accessibility

- Visible keyboard focus on all interactive elements
- Proper ARIA attributes
- Respects `prefers-reduced-motion`
- Semantic HTML5 elements
- Adequate color contrast

## 📄 Project Structure

```
├── src/
│   ├── components/          # React components
│   │   ├── Header.jsx
│   │   ├── ServiceSelection.jsx (Hero)
│   │   ├── DateSelection.jsx (TrustBar)
│   │   ├── TimeSelection.jsx (Services)
│   │   ├── CustomerNameInput.jsx (WhyChooseUs)
│   │   ├── Summary.jsx (Testimonials)
│   │   ├── WhatsAppButton.jsx (ServiceArea)
│   │   ├── FinalCTA.jsx
│   │   └── Footer.jsx
│   ├── App.jsx             # Main component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🎯 Conversion-Focused Design

This site is designed to convert visitors into calls. Key conversion elements:

1. **Phone number in header** - Always visible, prominent
2. **Hero CTAs** - "Call Now" and "Get a Free Quote"
3. **Trust signals** - Licensed, insured, reviews, experience
4. **Multiple contact points** - Header, hero, final CTA section
5. **Simple form** - Low friction quote request
6. **Emergency service emphasis** - 24/7 availability highlighted

## 📄 License

This project is open source and available for personal and commercial use.

## 💡 Customization Tips

- **Phone number**: Update all instances of `(512) 555-0199` to your actual number
- **Business name**: Replace "Summit Air & Heating" with your business name
- **Service area**: Update neighborhoods in ServiceArea component
- **Testimonials**: Replace with real customer reviews
- **Services**: Modify services array in Services component

## 🐛 Troubleshooting

### Vite won't start
```bash
# Clean node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Tailwind not working
Ensure `postcss.config.js` and `tailwind.config.js` are in the project root.

---

Built with ❤️ for local service businesses
