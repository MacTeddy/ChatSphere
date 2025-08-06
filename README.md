# Portfolio Website

A stunning dark-themed programmer portfolio built with modern web technologies, featuring circular skill indicators, CV download functionality, and a responsive contact form.

## 🌟 Features

- **Dark Theme Design**: Elegant dark color scheme with glass card effects and gradients
- **Smooth Animations**: Powered by Framer Motion for seamless user experience
- **Circular Skills Display**: Animated circular progress indicators showing skill percentages
- **CV Download**: One-click CV download functionality with floating action button
- **Contact Form**: Fully functional contact form with email notifications
- **Responsive Design**: Mobile-first approach ensuring perfect display on all devices
- **SEO Optimized**: Meta tags and structured content for better search visibility

## 🚀 Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework with custom dark theme
- **Framer Motion** - Smooth animations and transitions
- **Wouter** - Lightweight client-side routing
- **TanStack Query** - Server state management and caching
- **React Hook Form** - Form handling with validation
- **Radix UI** - Accessible UI component primitives
- **Lucide React** - Beautiful icon library

### Backend
- **Express.js** - Fast web framework for Node.js
- **TypeScript** - Type-safe server development
- **Drizzle ORM** - Type-safe database queries
- **Zod** - Runtime type validation
- **Nodemailer** - Email sending functionality
- **PostgreSQL** - Relational database (with in-memory fallback)

### Development Tools
- **Vite** - Fast build tool and dev server
- **ESBuild** - Fast JavaScript bundler
- **Drizzle Kit** - Database migrations and management

## 📦 Installation

1. Clone the repository:
```bash
git clone [your-repo-url]
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (optional):
```bash
# Create .env file for email configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CONTACT_EMAIL=your-contact@gmail.com
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

## 🏗️ Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utility functions and configurations
│   │   ├── pages/         # Page components
│   │   ├── App.tsx        # Main app component
│   │   ├── main.tsx       # React entry point
│   │   └── index.css      # Global styles and theme
│   └── index.html         # HTML template
├── server/                # Backend Express application
│   ├── public/           # Static files (CV, etc.)
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # API route handlers
│   ├── storage.ts        # Data storage interface
│   └── vite.ts          # Vite integration
├── shared/               # Shared code between client and server
│   └── schema.ts        # Database schemas and validation
└── package.json         # Project dependencies and scripts
```

## 🎨 Customization

### Personal Information
Update the following files with your information:
- `client/src/components/hero-section.tsx` - Name and introduction
- `client/src/components/about-section.tsx` - About me content and statistics
- `client/src/components/contact-section.tsx` - Contact information
- `client/src/pages/portfolio.tsx` - SEO meta tags and title
- `server/public/cv/` - Replace with your CV file

### Skills and Projects
- `client/src/components/skills-section.tsx` - Update skills and percentages
- `client/src/components/projects-section.tsx` - Add your actual projects

### Styling
- `client/src/index.css` - Modify color scheme and theme variables
- Component-specific styling in individual component files

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts to deploy

### Deploy to Other Platforms
The built application in the `dist` folder can be deployed to any Node.js hosting platform.

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run check` - Type checking
- `npm run db:push` - Push database schema changes

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from modern portfolio websites
- Icons by [Lucide](https://lucide.dev/)
- Images from [Unsplash](https://unsplash.com/)
- UI components based on [shadcn/ui](https://ui.shadcn.com/)

---

Built with ❤️ using modern web technologies