# Personal Portfolio Website

A modern, responsive, and production-ready portfolio website for **Patil Bhanu Kiran Reddy** - Aspiring Software Developer specializing in Java, Python, and IoT.

## 🌟 Features

- **Modern Design**: Clean, professional aesthetic with vibrant gradients and smooth animations
- **Fully Responsive**: Mobile-first design that looks great on all devices
- **Dark Mode**: Toggle between light and dark themes with localStorage persistence
- **Accessible**: Semantic HTML5 and WCAG-compliant markup
- **SEO Optimized**: Meta tags, Open Graph tags, and proper heading structure
- **Smooth Animations**: Fade-in effects, scroll animations, and micro-interactions
- **Performance**: Optimized for fast load times and Core Web Vitals

## 📂 Project Structure

```
portfolio-project/
├── index.html          # Main HTML file
├── style.css           # Stylesheet with design tokens and responsive design
├── script.js           # JavaScript for interactivity and animations
├── README.md           # This file
└── assets/             # Images and downloadable files
    ├── headshot.jpg    # Professional headshot
    ├── resume.pdf      # Downloadable resume
    ├── og-image.jpg    # Open Graph preview image
    ├── project-hydroponics.jpg
    ├── project-animal-protection.jpg
    ├── project-chatbot.jpg
    └── project-fitness.jpg
```

## 🚀 Quick Start

### Option 1: Open Locally

1. Simply open `index.html` in any modern web browser
2. No build process or dependencies required!

### Option 2: Use a Local Server (Recommended)

For the best experience, use a local development server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (npx)
npx serve

# Using VS Code Live Server extension
# Right-click on index.html -> "Open with Live Server"
```

Then visit `http://localhost:8000` in your browser.

## 🎨 Customization Guide

### 1. Replace Placeholder Images

Update the following images in the `assets/` folder:

- **Headshot**: Replace `assets/headshot.jpg` with your professional photo
- **Resume**: Replace `assets/resume.pdf` with your actual resume
- **Project Images**: Update project screenshots in `assets/`
- **OG Image**: Create a 1200x630px image for `assets/og-image.jpg`

### 2. Update Content

**Personal Information** (in `index.html`):
- Search for your name and update as needed
- Modify bio, education, and skills sections
- Update contact information (email, phone, LinkedIn, GitHub)

**Projects**:
- Replace project descriptions and tech stacks
- Update GitHub links from placeholder to actual repositories

**Colors** (in `style.css`):
- Modify CSS variables in the `:root` section:
  ```css
  --color-primary: hsl(250, 84%, 54%);  /* Main brand color */
  --color-secondary: hsl(340, 82%, 52%);
  --color-accent: hsl(180, 76%, 48%);
  ```

### 3. Dark Mode Customization

Adjust dark mode colors in `style.css` under `[data-theme="dark"]`:
```css
[data-theme="dark"] {
    --color-bg-primary: hsl(240, 15%, 10%);
    /* ...other dark mode variables */
}
```

## 🌐 Deployment

### Deploy to GitHub Pages

1. Create a new GitHub repository
2. Push your code to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```
3. Go to **Settings** → **Pages**
4. Select **main** branch as source
5. Your site will be live at `https://yourusername.github.io/portfolio/`

### Deploy to Netlify

1. Go to [Netlify](https://www.netlify.com/)
2. Drag and drop the entire folder
3. Your site is live instantly!

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 📱 Responsive Breakpoints

The website is optimized for the following breakpoints:

- **Mobile**: 0-480px
- **Tablet**: 481-768px
- **Desktop**: 769-968px
- **Large Desktop**: 969px+

## 🎯 Key Sections

1. **Hero**: Eye-catching introduction with call-to-action buttons
2. **About**: Professional bio and language skills
3. **Education**: Timeline of academic achievements
4. **Skills**: Interactive skill categories and proficiency bars
5. **Projects**: Featured project cards with tech stacks
6. **Certifications**: Professional certifications and achievements
7. **Contact**: Contact form with mailto functionality

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Performance Tips

1. **Optimize Images**: Compress images using [TinyPNG](https://tinypng.com/)
2. **Use WebP Format**: Convert images to WebP for better compression
3. **Lazy Loading**: Images load only when visible (already implemented)
4. **Minimize CSS/JS**: Use minification tools before production deployment

## 🎨 Design Tokens

The website uses a comprehensive design system with CSS variables for easy theming:

- **Colors**: Primary, secondary, accent, and semantic colors
- **Typography**: Font families, sizes, and weights
- **Spacing**: Consistent spacing scale (xs to 4xl)
- **Shadows**: Multiple shadow levels for depth
- **Border Radius**: Predefined radius values
- **Transitions**: Standardized animation durations

## 📄 Features Reference

### Dark Mode
- Click the moon/sun icon in the top-right corner
- Preference is saved in localStorage
- Automatically persists across sessions

### Contact Form
- Uses `mailto:` for email submission
- Opens default email client with pre-filled information
- Can be replaced with a backend service (FormSpree, Netlify Forms, etc.)

### Download Resume
- Click "Download Resume" to download PDF
- Ensure `assets/resume.pdf` exists

### Smooth Scrolling
- Navigation links smoothly scroll to sections
- Mobile menu closes automatically on link click

### Scroll Animations
- Elements fade in when entering viewport
- Skill bars animate on scroll
- Intersection Observer for performance

## 🛠️ Regenerating Styles with Antigravity

To request style changes or regenerations through Antigravity:

1. Be specific about what you want to change
2. Reference the design tokens (CSS variables) when possible
3. Request changes like:
   - "Change the primary color to blue"
   - "Make the hero section taller"
   - "Adjust spacing in the projects section"

## 📞 Contact

**Patil Bhanu Kiran Reddy**
- Email: [bhanukiran1643@gmail.com](mailto:bhanukiran1643@gmail.com)
- Phone: +91 9392484844
- LinkedIn: [linkedin.com/in/patilbhanu](https://www.linkedin.com/in/patilbhanu)
- GitHub: [github.com/patilbhanu](https://github.com/patilbhanu)

## 📝 License

This portfolio is free to use as a template. Feel free to fork and customize it for your own use!

---

**Built with ❤️ using HTML, CSS, and JavaScript**

*No frameworks, no dependencies, just clean, modern web development.*
