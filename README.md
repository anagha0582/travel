# Travel Landing Page - Complete Project

A responsive, interactive travel agency landing page built with **Tailwind CSS** and **vanilla JavaScript**. Features modern UI/UX components including sliders, accordions, tabs, form validation, search functionality, and email integration.

## 🎯 Features

### ✅ Styling & Layout
- **Tailwind CSS** for consistent, responsive design
- Mobile-first responsive layout (mobile, tablet, desktop)
- Custom color palette (travel-blue, travel-red)
- Reusable components (Header, Footer, Hero, Cards, Buttons)
- Semantic HTML5 structure

### ✅ Interactive Features
- **Hero Image Slider** - Auto-rotating background images with manual controls
- **Section Sliders** - Testimonials slider with navigation dots
- **Tabs** - Adventure, Relaxation, Culture, Wildlife travel types
- **Accordion** - FAQ section with expandable items
- **Forms** - Contact form with validation and email integration
- **Search** - Real-time search across destinations, guides, and services
- **Dynamic Content** - Data loaded from JSON files

### ✅ Media Enhancements
- Video backgrounds for destination cards
- Responsive image handling
- Optimized media loading

### ✅ Accessibility & Performance
- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Focus states for interactive elements
- Screen reader compatible
- Smooth scrolling behavior

## 📁 Project Structure

```
travel-landing-page/
├── index.html                 # Main HTML file
├── package.json              # Project dependencies
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS configuration
├── README.md                 # This file
├── dist/
│   └── output.css           # Compiled Tailwind CSS
├── src/
│   ├── css/
│   │   ├── tailwind.css     # Tailwind directives
│   │   ├── components.css   # Custom component styles
│   │   └── utilities.css    # Custom utility classes
│   ├── js/
│   │   ├── index.js         # Main entry point
│   │   ├── components.js    # All component classes
│   │   └── api.js           # API handler for data fetching
│   ├── data/
│   │   └── posts.json       # Mock data (destinations, guides, services)
│   └── assets/
│       ├── images/          # Image files
│       └── videos/          # Video files
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No installation required! The project uses CDN links.

### Quick Start

1. **Open the project:**
   - Open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Python 2
     python -m SimpleHTTPServer 8000
     
     # Using Node.js (if installed)
     npx http-server
     ```

2. **Access the site:**
   - Open `http://localhost:8000` in your browser

## 📋 Components Overview

### 1. **HeroSlider**
- Auto-rotating hero section with 4 slides
- Manual navigation with arrows and dots
- Pause on hover functionality
- Smooth opacity transitions

### 2. **FAQAccordion**
- 6 FAQ items covering common questions
- Single item open at a time
- Smooth expand/collapse animations
- Icon rotation on toggle

### 3. **SearchFunctionality**
- Real-time search as you type
- Searches across destinations, guides, and services
- Click results to navigate to relevant section
- Dropdown results display

### 4. **Navigation**
- Fixed header with smooth scrolling
- Mobile menu toggle
- Active link highlighting based on scroll position
- Keyboard accessible

### 5. **FormHandler**
- **Contact Form** - Name, email, message validation
- **Email Signup** - Newsletter subscription
- **Validation Rules:**
  - Email format validation (RFC 5322)
  - Required field checking
  - Message length validation (min 10 chars)
- **Success/Error Messages** - Animated feedback with icons
- **Email Integration** - Ready for EmailJS setup

### 6. **TestimonialsSlider**
- 4 testimonial slides
- Auto-rotating with manual controls
- Navigation dots for quick access
- Pause on hover

### 7. **TabsFunctionality**
- 4 travel type tabs (Adventure, Relaxation, Culture, Wildlife)
- Smooth tab switching with animations
- Keyboard navigation support
- Active state styling

## 🔧 Form Validation & Email Setup

### Current Implementation
The form currently validates and logs submissions to the browser console. Messages are displayed with success/error states.

### To Enable Email Sending (Optional)

#### Option 1: Using EmailJS (Recommended)

1. **Create EmailJS Account:**
   - Go to [EmailJS.com](https://www.emailjs.com)
   - Sign up for free
   - Create a new email service (Gmail recommended)
   - Create an email template

2. **Get Your Credentials:**
   - Service ID
   - Template ID
   - Public Key

3. **Update `index.html`:**
   ```javascript
   emailjs.init("YOUR_PUBLIC_KEY");
   ```

4. **Update `components.js` (line 363):**
   ```javascript
   emailjs.init('YOUR_EMAILJS_PUBLIC_KEY');
   ```

5. **Update `components.js` (line 438):**
   ```javascript
   await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams);
   ```

#### Option 2: Using a Backend Service
- Set up a Node.js/Express backend
- Use Nodemailer or SendGrid
- Update the form submission to POST to your backend

### Form Validation Rules

**Contact Form:**
- ✓ Name: Required, non-empty
- ✓ Email: Valid format (user@example.com)
- ✓ Message: Required, minimum 10 characters

**Email Signup:**
- ✓ Email: Valid format required

**Feedback:**
- ✓ Success messages (green) with checkmark icon
- ✓ Error messages (red) with exclamation icon
- ✓ Info messages (blue) with info icon
- ✓ Auto-dismiss after 6 seconds

## 🎨 Customization

### Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  'travel-blue': '#1e3a8a',
  'travel-red': '#dc2626',
}
```

### Fonts
Edit `tailwind.config.js`:
```javascript
fontFamily: {
  sans: ['Your Font Family', 'sans-serif'],
}
```

### Content
- Update `src/data/posts.json` for destinations, guides, and services
- Edit HTML sections for text content
- Replace images in `src/assets/images/`
- Replace videos in `src/assets/videos/`

## 📊 Data Structure

### posts.json Format

```json
{
  "destinations": [
    {
      "id": 1,
      "title": "Mountain Adventures",
      "description": "...",
      "type": "Adventure",
      "location": "...",
      "duration": "7-14 days",
      "price": "From $1,200",
      "image": "...",
      "tags": ["mountains", "hiking", ...]
    }
  ],
  "guides": [...],
  "services": [...]
}
```

## 🔍 Search Functionality

The search bar filters across:
- **Destinations** - Title, description, type, location, tags
- **Guides** - Name, specialty, description, tags
- **Services** - Title, description, tags

Results are limited to 5 items and clicking navigates to the relevant section.

## ♿ Accessibility Features

- ✓ Semantic HTML5 elements
- ✓ ARIA labels and roles
- ✓ Keyboard navigation (Tab, Enter, Space)
- ✓ Focus indicators on interactive elements
- ✓ Color contrast compliance
- ✓ Screen reader support
- ✓ Skip to main content (Alt + M)

## 📱 Responsive Breakpoints

- **Mobile:** < 640px
- **Tablet:** 640px - 1024px
- **Desktop:** > 1024px

All components adapt seamlessly across breakpoints.

## 🐛 Browser Support

- ✓ Chrome (latest)
- ✓ Firefox (latest)
- ✓ Safari (latest)
- ✓ Edge (latest)
- ✓ Mobile browsers

## 📝 JavaScript Classes

### HeroSlider
```javascript
new HeroSlider();
```

### FAQAccordion
```javascript
new FAQAccordion();
```

### SearchFunctionality
```javascript
new SearchFunctionality();
```

### Navigation
```javascript
new Navigation();
```

### FormHandler
```javascript
new FormHandler();
```

### TestimonialsSlider
```javascript
new TestimonialsSlider();
```

### TabsFunctionality
```javascript
new TabsFunctionality();
```

## 🚀 Performance Tips

1. **Images:** Use AVIF format for better compression
2. **Videos:** Keep video files small (< 5MB)
3. **Caching:** Enable browser caching in production
4. **Minification:** Minify CSS and JS in production
5. **Lazy Loading:** Consider lazy loading for images

## 📞 Contact Form Email Recipient

Currently configured to send to: **anuajumalu46@gmail.com**

To change, edit `components.js` line 349:
```javascript
this.recipientEmail = 'your-email@example.com';
```

## 🔐 Security Notes

- Never commit API keys or secrets to version control
- Use environment variables for sensitive data
- Validate all form inputs on the backend
- Implement CSRF protection for production
- Use HTTPS in production

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

## 📧 Support

For issues or questions, check the browser console for error messages and logs.

---

**Built with ❤️ for travel enthusiasts**
"# travel" 
