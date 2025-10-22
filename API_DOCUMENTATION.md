# Fable QUMAT MMC - Comprehensive API Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Core JavaScript APIs](#core-javascript-apis)
3. [Navigation Functions](#navigation-functions)
4. [UI Interaction Functions](#ui-interaction-functions)
5. [Animation and Observer APIs](#animation-and-observer-apis)
6. [Form Handling](#form-handling)
7. [CSS Components and Styling](#css-components-and-styling)
8. [Usage Examples](#usage-examples)
9. [Integration Guide](#integration-guide)

## Project Overview

This is a comprehensive agricultural website for "Fable QUMAT MMC" company, showcasing organic fertilizer products. The project consists of:

- **Main Application**: `index.html` - Single-page application with all core functionality
- **Category Pages**: Multiple HTML files for different plant categories
- **Responsive Design**: Mobile-first approach with modern CSS
- **Interactive Features**: JavaScript-powered animations and user interactions

### Technology Stack
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Icons**: Font Awesome 6.0.0
- **Fonts**: Google Fonts (Inter)
- **Architecture**: Single-page application with multiple category pages

## Core JavaScript APIs

### Main Application Functions (`index.html`)

#### `toggleMenu()`
**Purpose**: Controls mobile navigation menu visibility
**Parameters**: None
**Returns**: void
**Usage**:
```javascript
// Toggle mobile menu
toggleMenu();
```

**Implementation**:
```javascript
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}
```

#### `submitForm(event)`
**Purpose**: Handles contact form submission with validation
**Parameters**: 
- `event` (Event): Form submission event
**Returns**: void
**Usage**:
```javascript
// Form submission handler
<form onsubmit="submitForm(event)">
```

**Implementation**:
```javascript
function submitForm(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Simple form validation
    if (!data.name || !data.email || !data.message) {
        alert('Zəhmət olmasa bütün lazımi sahələri doldurun.');
        return;
    }
    
    // Simulate form submission
    alert('Mesajınız uğurla göndərildi! Tezliklə sizinlə əlaqə saxlayacağıq.');
    event.target.reset();
}
```

#### `playVideo(videoId)`
**Purpose**: Handles video playback (currently demo functionality)
**Parameters**: 
- `videoId` (number): ID of the video to play
**Returns**: void
**Usage**:
```javascript
// Play video with ID 1
playVideo(1);
```

#### `orderProduct(productName)`
**Purpose**: Initiates product ordering process
**Parameters**: 
- `productName` (string): Name of the product to order
**Returns**: void
**Usage**:
```javascript
// Order QUMAT KOMBİ MİX
orderProduct('QUMAT KOMBİ MİX');
```

## Navigation Functions

### Page Opening Functions

#### `openCottonPage()`
**Purpose**: Opens cotton (pambıq) information page
**Parameters**: None
**Returns**: void
**Usage**:
```javascript
openCottonPage(); // Opens pambiq.html in new tab
```

#### `openAlfalfaPage()`
**Purpose**: Opens alfalfa (yonca) information page
**Parameters**: None
**Returns**: void
**Usage**:
```javascript
openAlfalfaPage(); // Opens yonca.html in new tab
```

#### `openCornPage()`
**Purpose**: Opens corn (qarğıdalı) information page
**Parameters**: None
**Returns**: void
**Usage**:
```javascript
openCornPage(); // Opens qargidali.html in new tab
```

#### `openTomatoPage()`
**Purpose**: Opens tomato (pomidor) information page
**Parameters**: None
**Returns**: void
**Usage**:
```javascript
openTomatoPage(); // Opens pomidor.html in new tab
```

#### `openCucumberPage()`
**Purpose**: Opens cucumber (goyerti) information page
**Parameters**: None
**Returns**: void
**Usage**:
```javascript
openCucumberPage(); // Opens goyerti.html in new tab
```

### Category Page Functions

#### `openFruitTreesPage()`
**Purpose**: Opens fruit trees category page
**Parameters**: None
**Returns**: void
**Usage**:
```javascript
openFruitTreesPage(); // Opens meyve-agaclari.html
```

#### `openFruitGardensPage()`
**Purpose**: Opens fruit gardens category page
**Parameters**: None
**Returns**: void
**Usage**:
```javascript
openFruitGardensPage(); // Opens meyve-baglari.html
```

#### `openVegetablesPage()`
**Purpose**: Opens vegetables category page
**Parameters**: None
**Returns**: void
**Usage**:
```javascript
openVegetablesPage(); // Opens terevezler.html
```

#### `openGrainCropsPage()`
**Purpose**: Opens grain crops category page
**Parameters**: None
**Returns**: void
**Usage**:
```javascript
openGrainCropsPage(); // Opens taxil-bitkileri.html
```

#### `openTechnicalCropsPage()`
**Purpose**: Opens technical crops category page
**Parameters**: None
**Returns**: void
**Usage**:
```javascript
openTechnicalCropsPage(); // Opens texniki-bitkileri.html
```

#### `openGardenCropsPage()`
**Purpose**: Opens garden crops category page
**Parameters**: None
**Returns**: void
**Usage**:
```javascript
openGardenCropsPage(); // Opens bostan-bitkileri.html
```

### Sub-page Navigation Functions

#### `goBack()`
**Purpose**: Navigates back to previous page or home page
**Parameters**: None
**Returns**: void
**Usage**:
```javascript
goBack(); // Returns to previous page or index.html
```

**Implementation** (used in category pages):
```javascript
function goBack() {
    if (document.referrer && document.referrer.includes(window.location.hostname)) {
        window.history.back();
    } else {
        window.location.href = 'index.html';
    }
}
```

#### `openFruitPage(pageUrl)`
**Purpose**: Opens specific fruit information page
**Parameters**: 
- `pageUrl` (string): URL of the fruit page to open
**Returns**: void
**Usage**:
```javascript
openFruitPage('nar-baglari.html'); // Opens pomegranate page
```

#### `openVegetablePage(pageUrl)`
**Purpose**: Opens specific vegetable information page
**Parameters**: 
- `pageUrl` (string): URL of the vegetable page to open
**Returns**: void
**Usage**:
```javascript
openVegetablePage('pomidor.html'); // Opens tomato page
```

#### `openGrainPage(pageUrl)`
**Purpose**: Opens specific grain crop information page
**Parameters**: 
- `pageUrl` (string): URL of the grain page to open
**Returns**: void
**Usage**:
```javascript
openGrainPage('qargidali.html'); // Opens corn page
```

#### `openTechnicalCropPage(pageUrl)`
**Purpose**: Opens specific technical crop information page
**Parameters**: 
- `pageUrl` (string): URL of the technical crop page to open
**Returns**: void
**Usage**:
```javascript
openTechnicalCropPage('pambiq.html'); // Opens cotton page
```

#### `openGardenCropPage(pageUrl)`
**Purpose**: Opens specific garden crop information page
**Parameters**: 
- `pageUrl` (string): URL of the garden crop page to open
**Returns**: void
**Usage**:
```javascript
openGardenCropPage('kartof.html'); // Opens potato page
```

## UI Interaction Functions

### Scroll and Animation Functions

#### Header Scroll Effect
**Purpose**: Adds visual effect to header when scrolling
**Implementation**:
```javascript
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});
```

#### Smooth Scrolling for Navigation
**Purpose**: Enables smooth scrolling between page sections
**Implementation**:
```javascript
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        // Close mobile menu if open
        document.querySelector('.nav-links').classList.remove('active');
    });
});
```

### Review System Functions

#### `updateReview()`
**Purpose**: Updates the displayed customer review
**Parameters**: None
**Returns**: void
**Usage**: Called automatically every 6 seconds

**Implementation**:
```javascript
function updateReview() {
    const review = reviews[currentReview];
    const reviewCard = document.querySelector('.review-card');
    
    reviewCard.style.opacity = '0';
    reviewCard.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        const stars = '<i class="fas fa-star"></i>'.repeat(review.rating);
        reviewCard.innerHTML = `
            <div class="reviewer-avatar">${review.avatar}</div>
            <div class="review-rating">${stars}</div>
            <p class="review-text">"${review.text}"</p>
            <div class="reviewer-info">
                <strong>${review.reviewer}</strong>
                <div class="reviewer-location">${review.location}</div>
            </div>
        `;
        reviewCard.style.opacity = '1';
        reviewCard.style.transform = 'scale(1)';
    }, 300);
}
```

#### `animateCounter(element, target)`
**Purpose**: Animates counter numbers for statistics
**Parameters**: 
- `element` (HTMLElement): Element containing the counter
- `target` (number): Target number to count to
**Returns**: void
**Usage**:
```javascript
animateCounter(document.querySelector('.stat-number'), 150);
```

## Animation and Observer APIs

### Intersection Observer for Animations

#### Main Animation Observer
**Purpose**: Triggers fade-in and scale-in animations when elements become visible
**Configuration**:
```javascript
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.classList.contains('fade-in')) {
                entry.target.classList.add('visible');
            }
            if (entry.target.classList.contains('scale-in')) {
                entry.target.classList.add('visible');
            }
        }
    });
}, observerOptions);
```

#### Statistics Counter Observer
**Purpose**: Triggers counter animation when stats section becomes visible
**Implementation**:
```javascript
const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const number = parseInt(text.replace(/[^0-9]/g, ''));
                animateCounter(stat, number);
            });
            statsObserver.unobserve(entry.target);
        }
    });
});
```

### CSS Animation Classes

#### `.fade-in`
**Purpose**: Fade-in animation for elements
**CSS**:
```css
.fade-in {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease-out;
}

.fade-in.visible {
    opacity: 1;
    transform: translateY(0);
}
```

#### `.scale-in`
**Purpose**: Scale-in animation for elements
**CSS**:
```css
.scale-in {
    opacity: 0;
    transform: scale(0.8);
    transition: all 0.6s ease-out;
}

.scale-in.visible {
    opacity: 1;
    transform: scale(1);
}
```

## Form Handling

### Contact Form Structure
**HTML Structure**:
```html
<form onsubmit="submitForm(event)">
    <input type="text" name="name" placeholder="Adınız" required>
    <input type="email" name="email" placeholder="E-mail ünvanınız" required>
    <textarea name="message" placeholder="Mesajınız" required></textarea>
    <button type="submit">Göndər</button>
</form>
```

### Form Validation
**Features**:
- Required field validation
- Email format validation (basic)
- User feedback via alerts
- Form reset after submission

## CSS Components and Styling

### Color Palette
```css
:root {
    --primary-green: #2E7D32;
    --light-green: #4CAF50;
    --accent-green: #81C784;
    --dark-green: #1B5E20;
    --primary-orange: #FF9800;
    --light-orange: #FFB74D;
    --accent-orange: #FFCC02;
    --dark-orange: #F57C00;
    --cream: #FFF8E1;
    --white: #ffffff;
    --dark-text: #1a1a1a;
    --light-text: #666666;
}
```

### Gradient Definitions
```css
:root {
    --gradient-primary: linear-gradient(135deg, #2E7D32, #FF9800);
    --gradient-secondary: linear-gradient(135deg, #4CAF50, #FFB74D);
    --gradient-accent: linear-gradient(135deg, #81C784, #FFCC02);
    --gradient-dark: linear-gradient(135deg, #1B5E20, #F57C00);
}
```

### Shadow System
```css
:root {
    --shadow-light: 0 4px 20px rgba(0,0,0,0.08);
    --shadow-medium: 0 8px 30px rgba(0,0,0,0.12);
    --shadow-heavy: 0 20px 60px rgba(0,0,0,0.15);
    --shadow-green: 0 4px 20px rgba(46, 125, 50, 0.2);
    --shadow-orange: 0 4px 20px rgba(255, 152, 0, 0.2);
}
```

### Responsive Breakpoints
```css
/* Mobile First Approach */
@media (min-width: 768px) { /* Tablet */ }
@media (min-width: 1024px) { /* Desktop */ }
@media (min-width: 1200px) { /* Large Desktop */ }
```

## Usage Examples

### Basic Page Integration
```html
<!DOCTYPE html>
<html lang="az">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Page Title</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
</head>
<body>
    <!-- Your content here -->
    
    <script>
        // Include the functions you need
        function goBack() {
            if (document.referrer && document.referrer.includes(window.location.hostname)) {
                window.history.back();
            } else {
                window.location.href = 'index.html';
            }
        }
    </script>
</body>
</html>
```

### Adding Animation to Elements
```html
<div class="fade-in">
    <!-- This element will fade in when it becomes visible -->
    <h2>Animated Content</h2>
</div>

<div class="scale-in">
    <!-- This element will scale in when it becomes visible -->
    <p>Scaled content</p>
</div>
```

### Creating Interactive Cards
```html
<div class="fruit-category-card" onclick="openFruitPage('example.html')">
    <div class="card-icon">
        <i class="fas fa-apple"></i>
    </div>
    <h3>Example Category</h3>
    <p>Description of the category</p>
</div>
```

### Form Integration
```html
<form onsubmit="submitForm(event)">
    <div class="form-group">
        <input type="text" name="name" placeholder="Your Name" required>
    </div>
    <div class="form-group">
        <input type="email" name="email" placeholder="Your Email" required>
    </div>
    <div class="form-group">
        <textarea name="message" placeholder="Your Message" required></textarea>
    </div>
    <button type="submit" class="submit-button">Send Message</button>
</form>
```

## Integration Guide

### 1. Setting Up the Project
1. Extract all files to your web server directory
2. Ensure all HTML files are in the same directory
3. Verify external CDN links are accessible

### 2. Customizing Content
1. **Text Content**: Edit HTML content directly in each file
2. **Images**: Replace placeholder images with actual product photos
3. **Colors**: Modify CSS custom properties in `:root` selector
4. **Fonts**: Update Google Fonts link if needed

### 3. Adding New Pages
1. Create new HTML file following existing structure
2. Include `goBack()` function for navigation
3. Add appropriate category opening functions
4. Update navigation links in main index.html

### 4. Extending Functionality
1. **Backend Integration**: Replace form submission alerts with actual API calls
2. **Video Integration**: Replace `playVideo()` demo with actual video players
3. **Database Integration**: Connect review system to database
4. **Multi-language**: Add language switching functionality

### 5. Performance Optimization
1. **Image Optimization**: Compress and optimize all images
2. **CSS Minification**: Minify CSS for production
3. **JavaScript Bundling**: Consider bundling JS for better performance
4. **CDN Usage**: Use CDN for external resources

### 6. SEO Considerations
1. **Meta Tags**: Ensure all pages have proper meta descriptions
2. **Structured Data**: Add JSON-LD structured data
3. **Alt Tags**: Add descriptive alt tags to all images
4. **Sitemap**: Create XML sitemap for better indexing

## Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Dependencies
- Font Awesome 6.0.0 (CDN)
- Google Fonts - Inter (CDN)
- Modern browser with ES6+ support

---

*This documentation covers all public APIs, functions, and components in the Fable QUMAT MMC website project. For additional support or customization requests, please refer to the individual HTML files for specific implementations.*