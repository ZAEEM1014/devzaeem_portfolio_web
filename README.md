# DevZaeem - Company Portfolio Website

A complete, production-ready, multi-page portfolio website for **DevZaeem**, a software development company specializing in Flutter (iOS & Android) app development and web development.

Built with plain HTML5, CSS3, and vanilla JavaScript - no frameworks, just clean, scalable, component-based architecture.

---

## 🚀 Features

- **Modern Design**: Bold, vibrant color palette with electric gradients and smooth animations
- **Fully Responsive**: Mobile-first approach with polished UI across all devices
- **Performance Optimized**: 60fps animations, lazy-loaded images, optimized assets
- **Reusable Components**: Modular CSS/JS architecture for easy maintenance
- **Scroll Animations**: Smooth IntersectionObserver-based reveal effects
- **Form Handling**: Integrated EmailJS/Formspree for contact forms
- **SEO Ready**: Semantic HTML5, proper meta tags, Open Graph support

---

## 📁 Project Structure

```
devzeemweb/
├── assets/
│   ├── images/
│   │   ├── projects/          # Project screenshots
│   │   ├── placeholder-generator.html  # Generate temp images
│   │   └── ...
│   ├── icons/
│   └── fonts/
├── css/
│   ├── variables.css          # Design tokens (colors, spacing, etc.)
│   ├── base.css               # CSS reset & global styles
│   ├── components.css         # Reusable components
│   ├── animations.css         # Animation definitions
│   └── pages/                 # Page-specific styles
│       ├── navbar.css
│       ├── footer.css
│       ├── home.css
│       ├── about.css
│       ├── services.css
│       ├── projects.css
│       ├── project-detail.css
│       ├── contact.css
│       └── lets-build.css
├── js/
│   ├── main.js                # Main entry point
│   ├── components/            # Component scripts
│   │   ├── navbar.js
│   │   ├── footer.js
│   │   ├── modal.js
│   │   └── formHandler.js
│   ├── utils/                 # Utility functions
│   │   ├── lazyLoad.js
│   │   ├── scrollAnimations.js
│   │   └── validators.js
│   └── pages/
│       └── project-detail.js
└── pages/
    ├── index.html             # Homepage
    ├── about.html             # About Us
    ├── services.html          # Services
    ├── projects.html          # Projects Portfolio
    ├── project-detail.html    # Project Detail Template
    ├── contact.html           # Contact Form
    └── lets-build.html        # Project Inquiry Form
```

---

## 🎨 Pages Overview

### 1. **Homepage** (`index.html`)
- Hero section with animated gradient background
- Services overview (6 service cards)
- Featured projects (4 project cards)
- Stats section with animated counters
- How We Work timeline
- Testimonials
- Final CTA

### 2. **About Us** (`about.html`)
- Our Story
- Mission & Vision
- What Makes Us Different (6 differentiators)
- Tech Stack & Expertise
- Team/Founder spotlight (Zaeem Akhtar)
- Our Values (6 core values)

### 3. **Services** (`services.html`)
- Detailed breakdown of 6 services:
  - Flutter Mobile App Development
  - Web Development
  - UI/UX Design
  - App Store & Play Store Deployment
  - Web Hosting & Deployment
  - Maintenance & Support

### 4. **Projects** (`projects.html`)
- Filterable project grid (All / Mobile Apps / Web Apps)
- 5 featured projects:
  - BuzzMe (social/live-streaming app)
  - Laundramat (laundry service app)
  - Bhookh Lagi (food delivery app)
  - Rapid Estimate & Design (UK construction platform)
  - The Captain Truck (logistics app)

### 5. **Project Detail** (`project-detail.html`)
- Dynamic template populated via JavaScript
- Problem/Solution/Impact sections
- Tech stack, features, gallery
- Statistics and testimonials
- Project navigation (prev/next)

### 6. **Contact** (`contact.html`)
- Contact form (Name, Email, Subject, Message)
- Contact information
- Business hours
- Quick links

### 7. **Let's Build** (`lets-build.html`)
- Comprehensive project inquiry form
- Project type selection (21 options)
- Budget range, timeline
- What happens next timeline
- Why work with us section

---

## ⚙️ Setup Instructions

### 1. **Install a Local Server**

You'll need a local development server to run the site properly. Choose one:

**Option A: VS Code Live Server (Recommended)**
1. Install [Visual Studio Code](https://code.visualstudio.com/)
2. Install the "Live Server" extension
3. Right-click `index.html` → "Open with Live Server"

**Option B: Python Simple Server**
```bash
# Python 3
cd devzeemweb
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Option C: Node.js http-server**
```bash
npm install -g http-server
cd devzeemweb
http-server -p 8000
```

Then open: `http://localhost:8000/pages/index.html`

### 2. **Generate Placeholder Images**

Open `assets/images/placeholder-generator.html` in your browser:
1. Click "Generate All Images"
2. Right-click each image and save to `assets/images/projects/`
3. Replace with real project screenshots when available

### 3. **Configure Form Submissions**

Both the Contact and Let's Build forms need a backend service. Choose one:

#### **Option A: EmailJS (Recommended)**

1. **Sign up** at [EmailJS](https://www.emailjs.com/)
2. **Create an Email Service**:
   - Dashboard → Email Services → Add New Service
   - Choose Gmail, Outlook, or other
   - Connect your email account
   - Copy the **Service ID**

3. **Create an Email Template**:
   - Dashboard → Email Templates → Create New Template
   - Use these template variables:
     ```
     From: {{from_name}} ({{reply_to}})
     Subject: {{subject}}
     Message: {{message}}

     For Let's Build form, also include:
     Company: {{company_name}}
     Phone: {{phone}}
     Project Type: {{project_type}}
     Budget: {{budget_range}}
     Description: {{project_description}}
     ```
   - Copy the **Template ID**

4. **Get Your Public Key**:
   - Dashboard → Account → General
   - Copy your **Public Key**

5. **Update HTML Files**:

   **In `contact.html`**, find the form and update:
   ```html
   <form class="contact-form"
         data-form-handler
         data-form-service="emailjs"
         data-emailjs-service-id="YOUR_SERVICE_ID"
         data-emailjs-template-id="YOUR_TEMPLATE_ID"
         data-emailjs-public-key="YOUR_PUBLIC_KEY">
   ```

   **In `lets-build.html`**, find the form and update:
   ```html
   <form class="project-form"
         data-form-handler
         data-form-service="emailjs"
         data-emailjs-service-id="YOUR_SERVICE_ID"
         data-emailjs-template-id="YOUR_TEMPLATE_ID"
         data-emailjs-public-key="YOUR_PUBLIC_KEY">
   ```

6. **Add EmailJS Script**:

   Add this before closing `</body>` tag in both `contact.html` and `lets-build.html`:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
   ```

#### **Option B: Formspree**

1. **Sign up** at [Formspree](https://formspree.io/)
2. **Create a new form**
3. Copy your **Form ID** (looks like: `abc123def`)
4. **Update HTML Files**:

   **In `contact.html`**:
   ```html
   <form class="contact-form"
         data-form-handler
         data-form-service="formspree"
         data-formspree-form-id="YOUR_FORM_ID">
   ```

   **In `lets-build.html`**:
   ```html
   <form class="project-form"
         data-form-handler
         data-form-service="formspree"
         data-formspree-form-id="YOUR_FORM_ID">
   ```

---

## 🎯 Form Field Names

Ensure your form inputs have these exact `name` attributes for proper submission:

### Contact Form:
- `from_name` or `name`
- `reply_to` or `email`
- `subject`
- `message`

### Let's Build Form:
- `from_name` or `name`
- `reply_to` or `email`
- `phone`
- `company_name`
- `project_type`
- `budget_range`
- `timeline`
- `project_description`
- `additional_info`

---

## 🖼️ Image Optimization

For production, optimize all images:

1. **Use WebP format** with JPG fallback:
   ```html
   <picture>
     <source srcset="image.webp" type="image/webp">
     <img src="image.jpg" alt="Description" loading="lazy">
   </picture>
   ```

2. **Resize appropriately**:
   - Hero images: 1920px max width
   - Project cards: 800px max width
   - Icons: 256px max

3. **Compress with**:
   - [TinyPNG](https://tinypng.com/)
   - [Squoosh](https://squoosh.app/)
   - [ImageOptim](https://imageoptim.com/)

4. **Use `srcset` for responsive images**:
   ```html
   <img srcset="image-400.jpg 400w, image-800.jpg 800w, image-1200.jpg 1200w"
        sizes="(max-width: 400px) 400px, (max-width: 800px) 800px, 1200px"
        src="image-800.jpg" alt="Description" loading="lazy">
   ```

---

## 🚀 Deployment

### **Option 1: Vercel (Recommended)**

1. Install Vercel CLI: `npm install -g vercel`
2. Run: `vercel`
3. Follow prompts
4. Your site will be live at `https://your-project.vercel.app`

### **Option 2: Netlify**

1. Install Netlify CLI: `npm install -g netlify-cli`
2. Run: `netlify deploy`
3. Follow prompts
4. Your site will be live at `https://your-project.netlify.app`

### **Option 3: GitHub Pages**

1. Push code to GitHub
2. Go to Settings → Pages
3. Select branch and `/pages` folder
4. Your site will be at `https://username.github.io/devzeemweb`

### **Option 4: Traditional Hosting**

Upload entire `devzeemweb` folder to your hosting via FTP/SFTP.

---

## 🔧 Customization

### **Change Colors**

Edit `css/variables.css`:
```css
:root {
  --color-primary: #0066FF;      /* Change to your brand color */
  --color-secondary: #7C3AED;    /* Change to your accent color */
  /* ... more variables */
}
```

### **Change Fonts**

Edit `css/variables.css`:
```css
:root {
  --font-primary: 'Your Font', sans-serif;
  --font-heading: 'Your Heading Font', sans-serif;
}
```

Add font link in HTML `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font:wght@400;600;700&display=swap" rel="stylesheet">
```

### **Update Content**

- **Company info**: Search for "DevZaeem" and replace
- **Email**: Search for "zaeemakh117@gmail.com" and replace
- **LinkedIn**: Search for "zaeem-akhtar" and replace
- **Projects**: Edit `js/pages/project-detail.js` to update project data

---

## 📊 Performance Checklist

- ✅ Lazy-loaded images with blur-up effect
- ✅ IntersectionObserver for scroll animations (no scroll listeners)
- ✅ CSS custom properties for theming
- ✅ Transform/opacity-only animations (60fps)
- ✅ Preloaded critical fonts
- ✅ Minimal, optimized JavaScript
- ✅ Semantic HTML5
- ✅ Accessible (ARIA labels, keyboard navigation)

---

## 🐛 Troubleshooting

### **Forms not submitting**

1. Check browser console for errors
2. Verify EmailJS/Formspree credentials are correct
3. Ensure form `name` attributes match template variables
4. Check that EmailJS script is loaded

### **Images not loading**

1. Verify image paths are correct (relative to HTML file)
2. Check browser console for 404 errors
3. Ensure images exist in `assets/images/` folder

### **Animations not working**

1. Check that JavaScript files are loading (browser console)
2. Verify `scroll-reveal` classes are on elements
3. Test on a server (not `file://` protocol)

### **Mobile menu not opening**

1. Check that `navbar.js` is loading
2. Verify mobile menu HTML structure is correct
3. Check browser console for JavaScript errors

---

## 📞 Support

For questions or issues:
- **Email**: zaeemakh117@gmail.com
- **LinkedIn**: [linkedin.com/in/zaeem-akhtar](https://linkedin.com/in/zaeem-akhtar)

---

## 📄 License

This project is proprietary to DevZaeem. All rights reserved.

---

## 🙏 Acknowledgments

Built with:
- HTML5, CSS3, JavaScript (ES6+)
- Google Fonts (Inter, Poppins)
- EmailJS / Formspree for forms
- IntersectionObserver API for animations

---

**Built with ❤️ by DevZaeem**

*Last Updated: July 2024*
