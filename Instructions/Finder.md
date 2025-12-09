# Green Gems Hybrid — Finder Page Edit Guide

**File:** `finder.html`
**Related Files:** `styles/main.css`, `scripts/main.js`

---

## Project Overview

The **Finder Page** is the heart of Green Gems. It displays detailed information about all **six Singapore nature reserves and parks** in an easy-to-browse card layout. Each park gets its own section with photos, descriptions, key information, and visitor recommendations.

**Tech Stack:**
- HTML5 for page structure
- CSS3 for grid layouts and card styling
- No JavaScript needed (pure information display)

**Visual Tokens:**

| Color Name | Hex Code | Purpose |
|------------|----------|---------|
| **Light Green** | #A8D5A2 | Card borders, accents |
| **Dark Green** | #2E7D32 | Headings, highlights |
| **Beige** | #F5E8D0 | Background |
| **White** | #ffffff | Card backgrounds |
| **Text** | #1F2937 | Body text |

---

## What Does This Page Do?

The Finder Page helps visitors explore and compare Singapore's nature reserves by showing:

1. **Park Cards** - Each of the 6 parks gets a detailed card with photos and information
2. **Key Information** - Difficulty level, duration, opening hours, and entry fees
3. **Amenities** - What facilities are available at each location
4. **Recommendations Table** - A ranked list of parks from "Best Overall" to "Last Place"

---

## Page Structure Guide

### 1. Main Title (Lines 28-30)
```html
<h1>Find Your Park</h1>
<p>Discover the perfect park for your next nature adventure.</p>
```
**What it does:** Welcomes users and explains the page's purpose.

### 2. Park Cards (Lines 32-184)

Each park follows the same structure. Here's MacRitchie as an example:

```html
<section id="macritchie" class="section">
    <h2>MacRitchie Reservoir</h2>

    <!-- Overview paragraph -->
    <p><strong>Overview:</strong> Singapore's largest nature reserve featuring...</p>

    <!-- Park image -->
    <img src="https://..." alt="...">

    <!-- Info grid with 4 quick facts -->
    <div class="info-grid">
        <div class="info-item">
            <strong>Difficulty</strong>
            <p>Easy to Difficult</p>
        </div>
        <!-- Repeat for Duration, Opening Hours, Fee -->
    </div>

    <!-- Amenities paragraph -->
    <p><strong>Amenities:</strong> Toilets, Restrooms, Shelters...</p>
</section>
```

**Breaking this down:**

| Part | Purpose |
|------|---------|
| `<h2>` | Park name |
| `<p><strong>Overview:</strong>` | Description of the park |
| `<img>` | Photo of the park |
| `<div class="info-grid">` | 4 quick facts in a grid |
| `<p><strong>Amenities:</strong>` | Facilities available |

### 3. The Info Grid (Key Information)

```html
<div class="info-grid">
    <div class="info-item"><strong>Difficulty</strong><p>Easy to Difficult</p></div>
    <div class="info-item"><strong>Duration</strong><p>45–240 minutes</p></div>
    <div class="info-item"><strong>Opening Hours</strong><p>7 AM to 7 PM daily</p></div>
    <div class="info-item"><strong>Fee</strong><p>Free</p></div>
</div>
```

**What it does:** Shows 4 pieces of information in a responsive grid that:
- Displays as 1 column on mobile
- Displays as 2 or 4 columns on wider screens
- Uses light beige background for contrast

### 4. Recommendations Table (Lines 186-262)

```html
<section class="section">
    <h1>Our Top Recommendations</h1>
    <table class="recommend-table">
        <thead>
            <tr>
                <th>Rank</th>
                <th>Park</th>
                <th>Cost</th>
                <th>Duration</th>
                <th>Difficulty</th>
                <th>Opening Hours</th>
                <th>Recommendation</th>
            </tr>
        </thead>
        <tbody>
            <!-- 6 rows, one for each park -->
        </tbody>
    </table>
</section>
```

**What it does:** Provides a ranked comparison of all parks with:
- Rank (1-6, best to least)
- Park name
- Entry cost
- Duration of visit
- Difficulty level
- Operating hours
- Why that park has that ranking

---

## CSS Styling Explained

Key CSS classes that make this page work:

| CSS Class | What It Does |
|-----------|-------------|
| `.park-grid` | Container for all park cards (1 column layout) |
| `.section` | Individual card styling (white background, green border left) |
| `.section h2` | Park name styling (green text, bottom border) |
| `.info-grid` | Responsive grid for 4 quick facts |
| `.info-item` | Individual fact box (beige background) |
| `.info-item strong` | Label styling (green text) |
| `.recommend-table` | Table styling with borders and shadows |
| `.recommend-table th` | Header row (light gray background) |
| `.recommend-table tbody tr:hover` | Highlight row on hover |

---

## How to Edit Park Information

### To Change a Park's Description

**OLD:**
```html
<p><strong>Overview:</strong> Singapore's largest nature reserve featuring a 20km network...</p>
```

**NEW:**
```html
<p><strong>Overview:</strong> Your new description here about the park...</p>
```

### To Change Opening Hours

**OLD:**
```html
<div class="info-item"><strong>Opening Hours</strong><p>7 AM to 7 PM daily</p></div>
```

**NEW:**
```html
<div class="info-item"><strong>Opening Hours</strong><p>6 AM to 8 PM daily</p></div>
```

### To Change Park Images

**OLD:**
```html
<img src="https://mywowo.net/media/images/cache/singapore_macritchie..." alt="...">
```

**NEW:** (paste a new image link)
```html
<img src="https://newimage.com/photo.jpg" alt="Your description here">
```

**Important:** Always include good `alt` text that describes the image for accessibility!

### To Update the Rankings Table

Find the row for the park you want to change and update the cells:

**OLD:**
```html
<tr>
    <td>1</td>
    <td>MacRitchie Reservoir</td>
    <td>Free</td>
    <td>1.5–3 hrs</td>
    <td>moderate</td>
    <td>7am–7pm</td>
    <td>best overall because...</td>
</tr>
```

**NEW:** (update any cell)
```html
<tr>
    <td>2</td>  <!-- Changed rank -->
    <td>MacRitchie Reservoir</td>
    <td>Free</td>
    <td>2–4 hrs</td>  <!-- Changed duration -->
    <td>moderate</td>
    <td>7am–7pm</td>
    <td>second-best because...</td>  <!-- Changed description -->
</tr>
```

---

## Common Edits You Might Make

### Adding a New Park

1. Add a new `<section>` with all required elements:
```html
<section id="parkid" class="section">
    <h2>Park Name</h2>
    <p><strong>Overview:</strong> Description...</p>
    <img src="image-url" alt="Description">
    <div class="info-grid">
        <div class="info-item"><strong>Difficulty</strong><p>Easy/Moderate/Hard</p></div>
        <div class="info-item"><strong>Duration</strong><p>X–Y minutes</p></div>
        <div class="info-item"><strong>Opening Hours</strong><p>Time</p></div>
        <div class="info-item"><strong>Fee</strong><p>Cost</p></div>
    </div>
    <p><strong>Amenities:</strong> List amenities...</p>
</section>
```

2. Add a row to the recommendations table

### Updating Amenities

**OLD:**
```html
<p><strong>Amenities:</strong> Toilets, Restrooms, Shelters, Lockers</p>
```

**NEW:**
```html
<p><strong>Amenities:</strong> Toilets, Restrooms, Shelters, Lockers, Café, Parking</p>
```

---

## Quick Checklist

Before considering the Finder Page complete:

- [ ] All 6 park cards display correctly
- [ ] Each card has a clear photo that loads
- [ ] Info grid shows all 4 items (Difficulty, Duration, Hours, Fee)
- [ ] Amenities text is readable and accurate
- [ ] Recommendations table shows all 6 parks ranked 1-6
- [ ] Table columns align properly
- [ ] Park names in table match actual park cards
- [ ] Rankings make sense (best to least desirable)
- [ ] Page works on mobile (cards stack properly)
- [ ] All links in the page work
- [ ] Images have descriptive alt text

---

## Accessibility Quick Check

| Aspect | What to Check |
|--------|---------------|
| **Images** | Do all images have descriptive alt text? Can the page be understood without images? |
| **Tables** | Do table headers clearly identify what each column shows? |
| **Text** | Is text readable? Good contrast between text and background? |
| **Layout** | Does the page work on narrow screens (mobile)? |
| **Links** | Are hyperlinks clearly visible? Do they have hover effects? |
| **Keyboard** | Can users navigate using only keyboard? |

---

## Change Log

**Document Information:**
- **Last Updated:** December 2024
- **Page File:** `finder.html`
- **CSS File:** `styles/main.css`
- **Team:** Green Gems Team

**Summary:** This guide explains the Finder Page structure, which displays detailed information about six Singapore nature parks. The page uses card layouts for individual parks and a comparison table for rankings. No JavaScript is required—this page is purely informational HTML and CSS.

---

**Questions?** Review the code alongside this guide or ask a teammate!
