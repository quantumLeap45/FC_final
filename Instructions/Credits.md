# Green Gems Hybrid — Credits Page Edit Guide

**File:** `credits.html`
**Related Files:** `styles/main.css`, `scripts/main.js`

---

## Project Overview

The **Credits Page** gives proper recognition to all the sources, image creators, and organizations that helped build the Green Gems website. It includes an **attributions section** with important sources and a **detailed references section** organized by page, showing exactly which images came from where. The page also has a **contact form** for visitors to reach out with questions or feedback.

**Tech Stack:**
- HTML5 for page structure
- CSS3 for styling (forms, tables, lists)
- Vanilla JavaScript for form handling (if contact form functionality is needed)

**Visual Tokens:**

| Color Name | Hex Code | Purpose |
|------------|----------|---------|
| **Light Green** | #A8D5A2 | Borders, accents |
| **Dark Green** | #2E7D32 | Headings, buttons |
| **Beige** | #F5E8D0 | Section backgrounds |
| **White** | #ffffff | Text backgrounds, card backgrounds |
| **Text** | #1F2937 | Main text, form labels |

---

## What Does This Page Do?

The Credits Page has **three main functions:**

1. **Acknowledges Sources** - Lists important data sources and organizations (NParks, Wikipedia, etc.)
2. **Shows Image Credits** - Organized by page, displays where each image came from
3. **Provides Contact Form** - Allows visitors to send messages to the team

---

## Page Structure Guide

### 1. Page Title (Lines 28-30)
```html
<h1>Credits & Attributions</h1>
<p>Giving credit where it's due.</p>
```
**What it does:** Introduces the page topic.

### 2. Sources & Attributions Section (Lines 32-56)

```html
<div class="section sources-section">
    <h2>Primary Sources</h2>
    <ul>
        <li><strong>National Parks Board (NParks)</strong> - Official Singapore park information and descriptions</li>
        <li><strong>Wikipedia</strong> - Historical context and background information</li>
        <li><strong>Google Maps</strong> - Maps, directions, and location data</li>
    </ul>

    <h2>Special Thanks</h2>
    <ul>
        <li>Singapore's nature parks and reserves for their conservation efforts</li>
    </ul>
</div>
```

**What it does:**
- Lists the main sources used for park information
- Thanks organizations that contributed to the website
- Helps visitors understand where data came from

### 3. References & Image Credits Section (Lines 59-156)

This section is organized by page name and shows exactly which images are used where:

```html
<div class="section references-section">
    <h2>Image Credits by Page</h2>

    <h3>Home Page</h3>
    <ul>
        <li><strong>Background Image:</strong> <a href="link-here" target="_blank">Norwegian Nature Image</a></li>
    </ul>

    <h3>Finder Page</h3>
    <ul>
        <li><strong>Park Cards Images:</strong> All images from Wikimedia Commons</li>
        <li><strong>MacRitchie Reservoir:</strong> <a href="url" target="_blank">Wikimedia Commons Link</a></li>
        <!-- More parks... -->
    </ul>

    <h3>Safety Page</h3>
    <ul>
        <li><strong>Safety Preparation Image:</strong> <a href="url" target="_blank">Image Source</a></li>
    </ul>

    <h3>Directions Page</h3>
    <ul>
        <li><strong>All Maps:</strong> Embedded from Google Maps</li>
    </ul>

    <h3>Scenic Page</h3>
    <ul>
        <li><strong>Park Gallery Images:</strong> All images from Wikimedia Commons</li>
        <!-- Park images listed -->
    </ul>
</div>
```

**What it does:**
- Organizes all image sources by the page where they appear
- Provides clickable links to original image sources
- Makes it easy to find where each image came from
- Follows copyright and attribution best practices

### 4. Contact Us Form Section (Lines 159-204)

```html
<div class="section contact-section">
    <h2>Get In Touch</h2>
    <p>Have questions or feedback? We'd love to hear from you!</p>

    <form id="contactForm" class="contact-form">
        <!-- Name field -->
        <div class="form-group">
            <label for="name">Name</label>
            <input type="text" id="name" name="name" required>
        </div>

        <!-- Email field -->
        <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" name="email" required>
        </div>

        <!-- Message field -->
        <div class="form-group">
            <label for="message">Message</label>
            <textarea id="message" name="message" rows="5" required></textarea>
        </div>

        <button type="submit" class="btn">Send Message</button>
    </form>

    <!-- Success message (hidden initially) -->
    <div id="contactSuccess" style="display: none;">
        <p><strong>Thank you for reaching out!</strong> We'll get back to you soon.</p>
    </div>
</div>
```

**What it does:**
- Provides a form for visitors to contact the team
- Has three fields: Name, Email, and Message
- Shows a success message after submission
- All fields are required before submitting

---

## CSS Styling Explained

Key CSS classes used:

| CSS Class | What It Does |
|-----------|-------------|
| `.sources-section` | Styling for the sources/attributions section |
| `.references-section` | Container for all image credits organized by page |
| `.contact-section` | Contact form section styling |
| `.contact-form` | Form layout and styling |
| `.form-group` | Individual form field (label + input) container |
| `form-group label` | Label styling for form fields |
| `form-group input` | Text input styling (Name, Email) |
| `form-group textarea` | Large text area styling for messages |
| `#contactSuccess` | Success message styling (hidden initially) |
| `.btn` | Submit button styling |

---

## How to Edit Credits Information

### To Add a New Image Credit

**OLD:**
```html
<h3>Finder Page</h3>
<ul>
    <li><strong>MacRitchie Reservoir:</strong> <a href="https://upload.wikimedia.org/..." target="_blank">Wikimedia Commons</a></li>
</ul>
```

**NEW:**
```html
<h3>Finder Page</h3>
<ul>
    <li><strong>MacRitchie Reservoir:</strong> <a href="https://upload.wikimedia.org/..." target="_blank">Wikimedia Commons</a></li>
    <li><strong>New Park:</strong> <a href="https://new-source-url.com/..." target="_blank">Image Source Name</a></li>
</ul>
```

### To Change a Source Attribution

**OLD:**
```html
<li><strong>National Parks Board (NParks)</strong> - Official Singapore park information</li>
```

**NEW:**
```html
<li><strong>National Parks Board (NParks)</strong> - Official Singapore park information, trails, and visitor guidelines</li>
```

### To Update the Contact Form Placeholder Text

**OLD:**
```html
<label for="name">Name</label>
```

**NEW:**
```html
<label for="name">Your Full Name</label>
```

---

## Common Edits You Might Make

### Adding a New Image to Image Credits

When you add a new image to any page (Home, Finder, Scenic, Safety, or Directions), you should:
1. Find which page the image is used on
2. Locate that page's section in the References & Image Credits section
3. Add a new line with the image name and source link

**Example:**
```html
<h3>Scenic Page</h3>
<ul>
    <li><strong>Bukit Timah Nature Reserve:</strong> <a href="https://..." target="_blank">Wikimedia Commons</a></li>
    <li><strong>New Image:</strong> <a href="https://new-link.com/..." target="_blank">Image Source</a></li>
</ul>
```

### Updating Sources

If you find a new source that helped build the website, add it to the Primary Sources list:

```html
<h2>Primary Sources</h2>
<ul>
    <li><strong>National Parks Board (NParks)</strong> - Official Singapore park information</li>
    <li><strong>Wikipedia</strong> - Historical context and background information</li>
    <li><strong>Google Maps</strong> - Maps, directions, and location data</li>
    <li><strong>New Source Name</strong> - What this source helped with</li>
</ul>
```

### Maintaining Copyright Best Practices

Always include:
- The original creator's name or organization
- A link to the original source
- The name of the page where the image is used
- Keep the `target="_blank"` so links open in new tabs

---

## Quick Checklist

Before considering the Credits Page complete:

- [ ] All Primary Sources are listed accurately
- [ ] Special Thanks section is complete
- [ ] Image Credits are organized by page
- [ ] Every image on the website has a credit listed
- [ ] All image source links are working
- [ ] Links open in new tabs (target="_blank")
- [ ] Contact form Name field shows/works
- [ ] Contact form Email field shows/works
- [ ] Contact form Message field shows/works
- [ ] Submit button works on contact form
- [ ] Success message appears after submission
- [ ] Form can be submitted multiple times
- [ ] Page works on mobile
- [ ] All text is readable
- [ ] No broken links to image sources

---

## Accessibility Quick Check

| Aspect | What to Check |
|--------|---------------|
| **Forms** | Are all form labels associated with inputs? Can keyboard users tab through fields? |
| **Links** | Are image credit links descriptive? |
| **Text** | Are headings clear and properly hierarchical? |
| **Form Fields** | Can users understand what information is required? |
| **Mobile** | Do form fields stack properly on small screens? |
| **Contrast** | Is text readable against the background? |

---

## Troubleshooting

### Contact form doesn't submit?
- Check that the form `id="contactForm"` exists
- Make sure all fields have the `required` attribute
- Verify the submit button is inside the form

### Image credit links don't work?
- Check the URL is complete and correct
- Make sure the link starts with `https://`
- Test the link in a new browser tab

### Success message doesn't show?
- Check that `id="contactSuccess"` exists in the HTML
- Make sure the JavaScript event listener is set up
- Verify the div has `style="display: none;"` initially

---

## Change Log

**Document Information:**
- **Last Updated:** December 2024
- **Page File:** `credits.html`
- **CSS File:** `styles/main.css`
- **JavaScript File:** `scripts/main.js` (if contact form has submission logic)
- **Team:** Green Gems Team

**Summary:** This guide explains the Credits Page, which includes attribution for data sources, organized image credits by page, and a contact form for visitor feedback. The page emphasizes copyright best practices and making it easy to find where each image came from. When adding new images to the website, remember to update the corresponding section on this page.

---

**Questions?** Review the code alongside this guide or ask a teammate!
