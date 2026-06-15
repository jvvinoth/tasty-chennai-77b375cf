# Tasty Chennai - Restaurant Website

A modern, production-ready marketing website for Tasty Chennai, a South Indian restaurant in Tambaram, Chennai. Built with Vite, React 18, TypeScript, and Tailwind CSS.

## 🎨 Design System

### Color Palette
The color scheme is inspired by South Indian spices and comfort food, featuring warm, earthy tones:

- **Primary (#D84315)**: Deep terracotta - evokes clay pots and tandoor warmth
- **Secondary (#8D6E63)**: Warm taupe-brown - grounding and earthy
- **Accent (#F57C00)**: Vibrant orange - used for CTAs and highlights
- **Background (#FFF8E1)**: Warm cream - like fresh dosa batter
- **Surface (#FFECB3)**: Light amber - card backgrounds
- **Text (#3E2723)**: Dark chocolate brown - rich and readable
- **Success (#689F38)**: Curry leaf green - vegetarian indicator

### Typography
- **Headings**: Poppins (600, 700) - bold, confident
- **Body**: Karla (400, 500) - readable, friendly
- Responsive font scaling with mobile-first approach

## 🚀 Features

- ⚡️ Lightning-fast performance with Vite
- 📱 Fully responsive mobile-first design
- ♿️ Accessible (WCAG AA compliant)
- 🎭 Smooth scroll animations and micro-interactions
- 🎯 SEO optimized with meta tags
- 🍽️ Dynamic menu with filterable categories
- 📍 Google Maps integration
- 💬 WhatsApp integration for quick contact
- 🎨 Custom design system with Tailwind CSS

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.tsx           # Sticky navigation with mobile menu
│   ├── HeroSection.tsx      # Hero with food photography
│   ├── MenuShowcase.tsx     # Filterable menu grid
│   ├── HowToOrder.tsx       # Dine-in, takeaway, delivery options
│   ├── LocationHours.tsx    # Map, address, hours, parking
│   ├── WhatsAppCTA.tsx      # WhatsApp contact banner
│   └── Footer.tsx           # Footer with contact & social
├── lib/
│   └── siteContent.ts       # All site copy and data (typed)
├── App.tsx                  # Main app component
├── main.tsx                 # Entry point
└── index.css                # Global styles, custom CSS
```

## 🛠️ Development

Install dependencies:
```bash
npm install
```

Start development server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

Lint code:
```bash
npm run lint
```

## 🎯 Key Sections

1. **Header** - Sticky navigation with smooth scroll, mobile hamburger menu
2. **Hero** - Full-screen hero with food photography and dual CTAs
3. **Menu** - Filterable dish showcase (Veg/Non-Veg/Biryanis/Sides)
4. **How to Order** - Three ordering methods with clear paths
5. **Location & Hours** - Embedded map with address, hours, parking info
6. **WhatsApp CTA** - Prominent contact banner
7. **Footer** - Contact info, social links, hours

## 🎨 Customization

All content is centralized in `src/lib/siteContent.ts`. To update:

- **Menu items**: Edit the `menu.dishes` array
- **Contact info**: Update `footer`, `whatsapp`, and `location` objects
- **Copy**: Modify any text in the content object
- **Colors**: Adjust the color palette in `tailwind.config.js` and `src/index.css`

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ♿️ Accessibility

- Semantic HTML5 elements
- ARIA labels on icon-only buttons
- Sufficient color contrast (WCAG AA)
- Keyboard navigation support
- Focus visible states
- Descriptive alt text on images

## 🚢 Deployment

This project is optimized for deployment on Vercel:

1. Push to GitHub
2. Connect repository to Vercel
3. Deploy with default Vite settings
4. Done! ✨

## 📄 License

MIT License - feel free to use this template for your projects.

## 🤝 Built With

- [Vite](https://vitejs.dev/) - Build tool
- [React 18](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Lucide React](https://lucide.dev/) - Icons

---

**Built for Tasty Chennai** 🍛
