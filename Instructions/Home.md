# Green Gems Hybrid — Home Page Edit Guide

**File:** `index.html`
**Related Files:** `styles/main.css`, `scripts/main.js`

---

## Project Overview

**Green Gems Hybrid** is a website designed to help Singapore locals discover and explore nature reserves and parks. The **Home Page** is the main landing page that welcomes visitors and gives them an overview of what the website offers. It also includes an interactive 5-star **rating form** where visitors can share their feedback about the website experience.

**Tech Stack:**
- HTML5 for page structure
- CSS3 for styling (colors, layouts, animations)
- Vanilla JavaScript for interactive rating form

**Visual Tokens:**
These are the colors and styles used throughout the website:

| Color Name | Hex Code | Purpose |
|------------|----------|---------|
| **Light Green** | #A8D5A2 | Accents, secondary elements |
| **Dark Green** | #2E7D32 | Headers, buttons, primary elements |
| **Beige** | #F5E8D0 | Background color |
| **Text Color** | #1F2937 | Main text (dark gray) |
| **White** | #ffffff | Card backgrounds, text on dark |

---

## What Does This Page Do?

The Home Page serves **three main purposes:**

1. **Welcomes Visitors** - Shows a beautiful header with the Green Gems logo and navigation to all other pages
2. **Explains the Purpose** - Tells visitors what Green Gems is about and what they can do on the website
3. **Collects Feedback** - Has an interactive rating form where visitors can rate their website experience

---

## Page Structure Guide

### 1. Header & Navigation (Lines 17-29)
```html
<header>
    <h1><a href="index.html">🌿 Green Gems</a></h1>
    <nav>
        <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="finder.html">Finder</a></li>
            <!-- ... other links ... -->
        </ul>
    </nav>
</header>
```
**What it does:** Shows the logo and navigation menu at the top. This header appears on EVERY page.

### 2. Hero Section (Lines 33-37)
```html
<section class="hero">
    <h2>Discover Singapore's Natural Treasures</h2>
    <p>Explore six incredible nature reserves...</p>
</section>
```
**What it does:** The large banner at the top with a background image and welcome message.

### 3. Information Sections (Lines 40-52)
These are regular content sections with white backgrounds explaining the website's purpose and what visitors can do.

**Example:**
```html
<section class="section">
    <h2>Our Purpose</h2>
    <p>Help Singapore locals quickly discover nature parks...</p>
</section>
```

### 4. Rating Form Section (Lines 55-84)

This is the interactive part where visitors can rate the website. Let me break it down:

#### The Rating Circles
```html
<div class="rating-circles">
    <button type="button" class="rating-circle" data-rating="1" aria-label="Rate 1 star">
        <span class="rating-number">1</span>
    </button>
    <!-- ... buttons 2-5 ... -->
</div>
```
**What it does:** Shows 5 clickable circles numbered 1-5. When you click a circle, it highlights that number as your rating selection.

#### The Hidden Input
```html
<input type="hidden" id="ratingValue" name="rating" value="">
```
**What it does:** Stores the rating value invisibly (1-5) so JavaScript can access it.

#### The Submit Button
```html
<button type="submit" class="btn btn-submit" id="submitBtn">Submit Rating</button>
```
**What it does:** When clicked, submits the form and shows a "Thanks for rating!" message.

---

## How JavaScript Makes the Rating Form Work

The JavaScript code in `scripts/main.js` handles all the interactive behavior. Here's how it works in simple terms:

### Step 1: When a visitor CLICKS a rating circle

```javascript
circle.addEventListener('click', function (e) {
    // Remove the 'active' class from all circles
    ratingCircles.forEach(c => c.classList.remove('active'));

    // Add 'active' class to the circle they clicked
    this.classList.add('active');

    // Save their rating (1, 2, 3, 4, or 5)
    const rating = this.getAttribute('data-rating');
    ratingValue.value = rating;

    // Show text like "You selected: 3 stars"
    ratingLabel.textContent = 'You selected: ' + rating + ' star' + (rating > 1 ? 's' : '');
});
```

**In plain English:** The code watches for clicks on the rating circles. When someone clicks a circle, it:
- Highlights that circle (adds a green background)
- Saves their rating number
- Displays confirmation text like "You selected: 3 stars"

### Step 2: When a visitor SUBMITS the form

```javascript
ratingForm.addEventListener('submit', function (e) {
    const rating = ratingValue.value;

    // Check if they selected a rating
    if (!rating) {
        ratingLabel.textContent = 'Please select a rating before submitting';
        return;
    }

    // Show the success popup
    successPopup.classList.add('show');

    // Auto-hide the popup after 3 seconds
    const autoHideTimeout = setTimeout(() => {
        successPopup.classList.remove('show');
    }, 3000);
});
```

**In plain English:** When they click Submit:
- It checks if they actually selected a rating
- If yes, shows a "Thanks for rating!" popup message
- The popup disappears automatically after 3 seconds
- The form resets so they can rate again if they want

---

## CSS Styling Explained

The rating form uses these CSS classes in `styles/main.css`:

| CSS Class | What It Does |
|-----------|-------------|
| `.rating-section` | Container for the entire rating section |
| `.rating-circles` | Flex container for the 5 circles |
| `.rating-circle` | Individual circle styling (60px, green border) |
| `.rating-circle.active` | Highlighted circle when selected (green background) |
| `.rating-label` | Text that shows "You selected: X stars" |
| `.success-popup` | The "Thanks for rating!" message box |
| `.success-popup.show` | Makes popup visible with animation |

---

## Common Edits You Might Make

### Changing the Rating Label Text

**OLD:**
```html
<p id="ratingLabel" class="rating-label">Please select a rating</p>
```

**NEW:** (if you want different text)
```html
<p id="ratingLabel" class="rating-label">Choose your rating</p>
```

### Changing the Success Message

**OLD** (in JavaScript):
```javascript
<p>Thanks for rating!</p>
```

**NEW:**
```javascript
<p>Thank you for your feedback!</p>
```

### Changing Circle Size

**In CSS:** Find `.rating-circle` and change:
```css
width: 60px;      /* Change to 70px for larger */
height: 60px;     /* Change to 70px for larger */
```

---

## Quick Checklist

Before considering the Home Page complete, verify:

- [ ] Logo and navigation links work (clicking them goes to correct pages)
- [ ] Background image displays clearly
- [ ] "Our Purpose" section is readable with good contrast
- [ ] All 5 rating circles are visible and clickable
- [ ] Clicking a circle highlights it in green
- [ ] "You selected: X stars" text appears and updates
- [ ] Submit button works
- [ ] "Thanks for rating!" popup appears after submit
- [ ] Popup disappears after 3 seconds
- [ ] Page looks good on mobile (small screens)
- [ ] All text is readable

---

## Accessibility Quick Check

| Aspect | What to Check |
|--------|---------------|
| **Visual** | Can users see the difference between selected and unselected circles? Is contrast good? |
| **Links** | Do all navigation links have descriptive text? |
| **Forms** | Does the rating form have labels? Can keyboard users select options? |
| **Images** | Does the background image degrade gracefully if it doesn't load? |
| **Text** | Is font size readable? Is spacing clear? |
| **Navigation** | Can users skip to main content? (there's a skip-link at the top) |

---

## Change Log

**Document Information:**
- **Last Updated:** December 2024
- **Page File:** `index.html`
- **CSS File:** `styles/main.css`
- **JavaScript File:** `scripts/main.js`
- **Team:** Green Gems Team

**Summary:** This guide explains the Home Page structure, including the hero section, information cards, and the interactive 5-star rating form. The rating system uses HTML buttons that JavaScript makes interactive, allowing users to select a rating and receive instant feedback.

---

**Questions?** If something doesn't make sense, review the code alongside this guide or ask a teammate!
