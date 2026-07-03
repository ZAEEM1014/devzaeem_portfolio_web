# DevZaeem Portfolio - Quick Start Guide

Get your portfolio site running in **5 minutes**!

---

## ⚡ Quick Setup (3 Steps)

### Step 1: Open the Site Locally

**Using VS Code** (Easiest):
1. Open the `devzeemweb` folder in VS Code
2. Install "Live Server" extension
3. Right-click `pages/index.html` → "Open with Live Server"
4. Site opens at `http://127.0.0.1:5500/pages/index.html`

**Using Python**:
```bash
cd devzeemweb
python -m http.server 8000
# Open http://localhost:8000/pages/index.html
```

### Step 2: Generate Placeholder Images

1. Open `assets/images/placeholder-generator.html` in browser
2. Click "Generate All Images"
3. Right-click each image → Save to `assets/images/projects/`

### Step 3: Configure Contact Forms

#### **EmailJS Setup** (5 min):

1. Go to [emailjs.com](https://www.emailjs.com/) → Sign up (free)

2. **Add Email Service**:
   - Dashboard → Email Services → "Add New Service"
   - Choose Gmail/Outlook
   - Connect your email

3. **Create Template**:
   - Dashboard → Email Templates → "Create New Template"
   - Add these fields:
     ```
     From: {{from_name}}
     Email: {{reply_to}}
     Subject: {{subject}}
     Message: {{message}}
     ```
   - Click "Save"

4. **Get Credentials**:
   - Service ID: Copy from Email Services page
   - Template ID: Copy from Email Templates page
   - Public Key: Dashboard → Account → General

5. **Update Both Forms**:

   In `pages/contact.html` and `pages/lets-build.html`, find `<form>` tag and replace placeholders:

   ```html
   <!-- BEFORE: -->
   data-emailjs-service-id="YOUR_EMAILJS_SERVICE_ID"
   data-emailjs-template-id="YOUR_EMAILJS_TEMPLATE_ID"
   data-emailjs-public-key="YOUR_EMAILJS_PUBLIC_KEY"

   <!-- AFTER: (with your actual values) -->
   data-emailjs-service-id="service_abc1234"
   data-emailjs-template-id="template_xyz5678"
   data-emailjs-public-key="abcdefGHIJKLM123456"
   ```

6. **Add EmailJS Script**:

   Add before `</body>` in both `contact.html` and `lets-build.html`:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
   ```

✅ **Done!** Forms will now send to your email.

---

## 🎨 Customize Your Site

### Change Brand Name:
1. Find/Replace all: `DevZaeem` → `YourCompanyName`
2. Files: All HTML files

### Change Email:
1. Find/Replace all: `zaeemakh117@gmail.com` → `your@email.com`
2. Files: All HTML files, README.md

### Change Colors:
Edit `css/variables.css`:
```css
--color-primary: #0066FF;     /* Your brand color */
--color-secondary: #7C3AED;   /* Your accent color */
```

### Add Real Project Images:
1. Replace images in `assets/images/projects/`
2. Name them: `buzzme.jpg`, `laundramat.jpg`, etc.
3. Recommended size: 800x500px

### Update Project Details:
Edit `js/pages/project-detail.js`:
- Update project data (title, description, features, etc.)

---

## 🚀 Deploy to Production

### Vercel (Easiest - 2 min):
```bash
npm install -g vercel
cd devzeemweb
vercel
```
Follow prompts → Done! Live URL provided.

### Netlify:
1. Drag and drop `devzeemweb` folder to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Done! Live in seconds.

### GitHub Pages:
1. Push to GitHub
2. Settings → Pages → Select branch
3. Done!

---

## ✅ Pre-Launch Checklist

Before going live:

- [ ] Update all EmailJS credentials in forms
- [ ] Replace placeholder images with real project screenshots
- [ ] Update company name throughout site
- [ ] Update email addresses and LinkedIn URL
- [ ] Test all navigation links
- [ ] Test contact form submission
- [ ] Test "Let's Build" form submission
- [ ] Check mobile responsiveness
- [ ] Optimize images (compress, convert to WebP)
- [ ] Add favicon.ico to root
- [ ] Test in Chrome, Firefox, Safari
- [ ] Check site on mobile device
- [ ] Run Google Lighthouse audit
- [ ] Add Google Analytics (optional)

---

## 🆘 Common Issues

**Forms not working?**
- Add EmailJS script to HTML
- Check credentials are correct
- Open browser console for errors

**Images not showing?**
- Generate placeholders first
- Check file names match exactly
- Use browser DevTools to check paths

**Animations jerky?**
- Run on a server (not `file://`)
- Check JavaScript console for errors

**Mobile menu not opening?**
- Check JavaScript files are loading
- Clear browser cache

---

## 📚 Full Documentation

See `README.md` for complete documentation including:
- Detailed file structure
- Advanced customization
- Performance optimization
- Form configuration details
- Deployment options

---

## 🎯 What's Included

✅ 7 Complete Pages:
- Homepage with hero, services, projects, testimonials
- About Us (6 sections)
- Services (6 detailed services)
- Projects (filterable portfolio)
- Project Detail (dynamic template)
- Contact (working form)
- Let's Build (project inquiry form)

✅ Features:
- Fully responsive design
- Smooth scroll animations
- Lazy-loaded images
- Mobile navigation
- Working contact forms
- SEO optimized
- 60fps animations
- Modular CSS/JS architecture

✅ Optimized for:
- Performance (< 2s load time)
- Mobile devices
- SEO (semantic HTML)
- Accessibility (ARIA labels)

---

**Need Help?**
- Email: zaeemakh117@gmail.com
- LinkedIn: [linkedin.com/in/zaeem-akhtar](https://linkedin.com/in/zaeem-akhtar)

---

**🎉 You're all set! Your portfolio is ready to impress clients.**

Built with ❤️ by DevZaeem
