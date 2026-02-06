# Vikas Singh - Professional Portfolio Website

A modern, professional portfolio website for Mobile App Engineer Vikas Singh, specializing in Flutter development.

## 🌟 Features

- **Modern Design**: Clean white and blue theme with premium aesthetics
- **Fully Responsive**: Optimized for all devices (desktop, tablet, mobile)
- **Smooth Animations**: Micro-interactions, hover effects, and scroll-triggered animations
- **Rich UI Components**:
  - Sticky navigation with smooth scrolling
  - Animated hero section with typed text effect
  - Interactive skill cards with progress bars
  - Project showcase with detailed modals
  - Timeline-based experience and education sections
  - Functional contact form with validation
  
## 📁 Project Structure

```
Flutter_dev_Portfoliyo/
├── index.html          # Main HTML file
├── css/
│   └── style.css      # Complete CSS with design system
├── js/
│   └── script.js      # JavaScript for interactivity
├── assets/
│   ├── images/        # Project images and screenshots
│   └── icons/         # Icons and graphics
└── README.md          # This file
```

## 🚀 Getting Started

### Option 1: Direct Open
Simply open `index.html` in your web browser.

### Option 2: Local Server (Recommended)
For best results, run with a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 🎨 Customization

### Update Personal Information

1. **Social Links**: Update URLs in the HTML (search for `yourusername` and `your.email@example.com`)
2. **Project Details**: Edit `projectData` object in `js/script.js`
3. **Colors**: Modify CSS variables in `:root` selector in `style.css`
4. **Images**: Add your images to `assets/images/` and update references

### Connecting Contact Form

The contact form currently simulates submission. To connect to a backend:

1. Update the `simulateFormSubmission()` function in `js/script.js`
2. Replace with actual API endpoint:

```javascript
async function simulateFormSubmission(data) {
    const response = await fetch('YOUR_API_ENDPOINT', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return response.json();
}
```

## 📝 Sections Included

1. **Header/Navigation**: Sticky nav with smooth scroll
2. **Hero**: Professional introduction with animated text
3. **About**: Comprehensive professional summary
4. **Skills**: 15 technical skills with animated progress bars
5. **Projects**: 6 featured projects with detailed modals
   - DocLogBook
   - DealaLead
   - Mobizone
   - Vimukti Sanstha
   - MobiBot
   - Biztura
6. **Experience**: Freelance and company project timeline
7. **Education**: Academic qualifications timeline
8. **Blog**: Placeholder for future blog posts
9. **Contact**: Form with validation and social links
10. **Footer**: Quick links and social media

## 🛠️ Technologies Used

- **HTML5**: Semantic markup with SEO optimization
- **CSS3**: Modern styling with custom properties, flexbox, grid
- **Vanilla JavaScript**: No dependencies, pure JS
- **Font Awesome**: Icons
- **Google Fonts**: Inter font family

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Performance

- Fast loading with optimized CSS and JavaScript
- Smooth 60fps animations
- Responsive images
- Minimal dependencies
- Clean, maintainable code

## 📄 License

This portfolio is created for Vikas Singh. Feel free to use the code structure as inspiration for your own portfolio.

## 👤 Contact

- **Name**: Vikas Singh
- **Location**: Faridabad, New Delhi (From Uttarakhand)
- **Specialization**: Flutter Development, Mobile App Engineering
- **Website**: [DocLogBook](https://www.doclogbook.com/) | [DealaLead](https://dealalead.com/)

---

Built with ❤️ using HTML, CSS, and JavaScript
