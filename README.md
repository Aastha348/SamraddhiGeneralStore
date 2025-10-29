# SamradhiGeneralStore & Jewelry Hub 💄✨

A beautiful, responsive 4-page website for **Aastha's Beauty & Jewelry Hub** - a wholesale and retail store offering premium cosmetics, bangles, jewelry, payal, bichudi, and accessories in Atra, Madhya Pradesh.

## 🌟 Features

### Pages
1. **Home Page**
   - Hero section with stunning visuals
   - Featured products showcase
   - Store introduction and values
   - Customer testimonials
   - Unique features (Wholesale & Retail, Quality, Local Trust)
   - Call-to-action sections

2. **About Page**
   - Store story and history
   - Mission and vision statements
   - Core values
   - Owner information (Aastha Rathore)
   - Authentic store images

3. **Products Page**
   - 18+ products across multiple categories
   - Interactive category filters (All, Cosmetics, Jewelry, Bangles, Payal & Bichudi, Accessories)
   - Product cards with images and descriptions
   - WhatsApp inquiry integration
   - Wholesale inquiry section

4. **Contact & Feedback Page**
   - Contact form with validation (Name, Email/Phone, Message)
   - Complete store information (Address, Phone, Email, Hours)
   - WhatsApp integration for instant messaging
   - Google Maps embed
   - Customer feedback form

### Design Features
- **Elegant Bronze & Pink Theme** - Luxury meets tradition
- **Smooth Animations** - Fade-in, scale, and hover effects
- **Fully Responsive** - Perfect on mobile, tablet, and desktop
- **SEO Optimized** - Proper meta tags and semantic HTML
- **Form Validation** - Client-side validation using Zod schema
- **WhatsApp Integration** - Direct customer communication

## 🛠️ Tech Stack

- **Framework**: React 18 with Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Shadcn/ui components
- **Routing**: React Router v6
- **Form Validation**: Zod
- **Icons**: Lucide React
- **State Management**: React Query (TanStack Query)

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone <YOUR_GIT_URL>
   cd <YOUR_PROJECT_NAME>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:8080
   ```

## 📁 Folder Structure

```
aastha-beauty-hub/
├── public/                 # Static assets
│   └── robots.txt
├── src/
│   ├── assets/            # Images and media
│   │   ├── hero-image.jpg
│   │   ├── bangles.jpg
│   │   ├── cosmetics.jpg
│   │   ├── payal.jpg
│   │   └── store-interior.jpg
│   ├── components/        # Reusable components
│   │   ├── ui/           # Shadcn UI components
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── pages/            # Page components
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Products.tsx
│   │   ├── Contact.tsx
│   │   └── NotFound.tsx
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # App entry point
│   └── index.css         # Design system (colors, animations)
├── index.html
├── package.json
├── tailwind.config.ts    # Tailwind configuration
├── vite.config.ts        # Vite configuration
└── README.md
```

## 🎨 Design System

The project uses a carefully crafted design system with semantic tokens:

### Colors (HSL)
- **Primary**: Bronze/Gold tones (`hsl(30 55% 45%)`)
- **Secondary**: Soft Pink (`hsl(350 100% 88%)`)
- **Background**: Cream (`hsl(30 100% 98%)`)
- **Accent**: Antique white (`hsl(36 56% 91%)`)

### Gradients
- Bronze gradient for CTAs
- Pink gradient for sections
- Hero overlay gradient

### Animations
- Fade-in effects
- Scale transformations
- Smooth hover transitions

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push code to GitHub**

2. **Connect to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-detect Vite configuration

3. **Deploy**
   - Click "Deploy"
   - Your site will be live in minutes!

### Or use Lovable's built-in deployment
- Click **Publish** button in the top right corner
- Your app will be deployed to Lovable's hosting

## 📱 Contact Information

- **Store Name**: Aastha's Beauty & Jewelry Hub
- **Owner**: Aastha Rathore
- **Location**: Near Main Market, Atra, Madhya Pradesh, India
- **Phone**: +91 98765 43210
- **Email**: contact@aasthastore.in
- **Hours**: Mon-Sat 9:00 AM - 8:00 PM

## 🔮 Future Enhancements

- [ ] Online ordering and delivery system
- [ ] Customer login and wishlist functionality
- [ ] E-commerce with payment gateway integration
- [ ] Loyalty rewards program
- [ ] Product image gallery page
- [ ] Blog section for beauty tips and trends
- [ ] Admin dashboard for inventory management
- [ ] Real-time chat support
- [ ] Product reviews and ratings

## 📄 License

This project is proprietary software for Aastha's Beauty & Jewelry Hub.

## 💡 Support

For technical issues or questions:
- Visit the [Lovable documentation](https://docs.lovable.dev/)
- Contact the development team

---

**Built with ❤️ using Lovable**
