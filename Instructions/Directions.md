# Green Gems Hybrid — Directions Page Edit Guide

**File:** `directions.html`
**Related Files:** `styles/main.css`

---

## Project Overview

The **Directions Page** helps visitors **get to each nature park**. Instead of describing locations with words alone, this page shows each park on a **live Google Map** along with practical travel information like which MRT (train) stations and bus numbers to use.

**Tech Stack:**
- HTML5 for page structure
- CSS3 for styling
- **Google Maps Embed** for interactive maps (no code needed—just embed codes)

**Visual Tokens:**

| Color Name | Hex Code | Purpose |
|------------|----------|---------|
| **Light Green** | #A8D5A2 | Table labels, accents |
| **Dark Green** | #2E7D32 | Buttons, headings |
| **Beige** | #F5E8D0 | Background |
| **White** | #ffffff | Card and table backgrounds |

---

## What Does This Page Do?

The Directions Page serves **three key functions:**

1. **Shows Location Maps** - Embedded Google Maps for each park
2. **Provides Transport Details** - MRT stations and bus numbers to reach each park
3. **Links to Navigation Apps** - "View Location" and "Get Directions" buttons that open Google Maps

---

## Page Structure Guide

### 1. Main Title (Lines 28-30)
```html
<h1>Getting There</h1>
<p>Find the best route to your next adventure.</p>
```
**What it does:** Introduces the page purpose.

### 2. Park Directions Section (Lines 32-164)

Each park has the same structure. Here's MacRitchie as an example:

```html
<section class="section">
    <h2>MacRitchie Reservoir</h2>

    <!-- Embedded Google Map -->
    <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988..."
        width="100%" height="400" style="border:0; border-radius: 8px; margin: 1rem 0;"
        allowfullscreen=""
        loading="lazy" referrerpolicy="no-referrer-when-downgrade">
    </iframe>

    <!-- Transport Information Table -->
    <table class="directions-table">
        <tr>
            <td><strong>By MRT</strong></td>
            <td>Caldecott MRT (CC17/TE9)</td>
        </tr>
        <tr>
            <td><strong>By Bus</strong></td>
            <td>52, 74, 93, 157, 165</td>
        </tr>
    </table>

    <!-- Action Buttons -->
    <a href="https://www.google.com/maps/search/MacRitchie..." class="btn">View Location</a>
    <a href="https://www.google.com/maps/dir/..." class="btn">Get Directions</a>
</section>
```

**Breaking this down:**

| Part | Purpose |
|------|---------|
| `<h2>` | Park name |
| `<iframe>` | Embedded Google Map showing exact location |
| `<table class="directions-table">` | MRT station and bus numbers |
| `<a class="btn">` | Links to Google Maps app for directions |

### 3. The Embedded Map (iframe)

```html
<iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988..."
    width="100%" height="400"
    style="border:0; border-radius: 8px; margin: 1rem 0;"
    allowfullscreen=""
    loading="lazy"
    referrerpolicy="no-referrer-when-downgrade">
</iframe>
```

**What it does:**
- Embeds a **live Google Map** from Google
- Shows the exact location of the park
- Users can zoom in/out and drag to explore
- Users can click "View larger map" to open Google Maps in full

### 4. The Directions Table

```html
<table class="directions-table">
    <tr>
        <td><strong>By MRT</strong></td>
        <td>Caldecott MRT (CC17/TE9)</td>
    </tr>
    <tr>
        <td><strong>By Bus</strong></td>
        <td>52, 74, 93, 157, 165</td>
    </tr>
</table>
```

**What it does:**
- Left column: Transport type (MRT, Bus)
- Right column: Specific stations/numbers
- Light green header for "By MRT"
- Alternating rows for readability

---

## CSS Styling Explained

Key CSS classes that make this page work:

| CSS Class | What It Does |
|-----------|-------------|
| `.section` | Card container (white bg, green left border) |
| `.directions-table` | Table styling with light borders |
| `.directions-table td:first-child` | Left column (light green background) |
| `.directions-table td` | Cell padding and text styling |
| `.btn` | Green button styling for action links |

---

## How to Edit Direction Information

### To Change an MRT Station

**OLD:**
```html
<td><strong>By MRT</strong></td>
<td>Caldecott MRT (CC17/TE9)</td>
```

**NEW:**
```html
<td><strong>By MRT</strong></td>
<td>Marymount MRT (CC-16)</td>
```

### To Change Bus Numbers

**OLD:**
```html
<td><strong>By Bus</strong></td>
<td>52, 74, 93, 157, 165</td>
```

**NEW:**
```html
<td><strong>By Bus</strong></td>
<td>67, 75, 170, 171, 184</td>
```

### To Add a New Transport Option

**OLD:**
```html
<table class="directions-table">
    <tr>
        <td><strong>By MRT</strong></td>
        <td>Station Name</td>
    </tr>
</table>
```

**NEW:**
```html
<table class="directions-table">
    <tr>
        <td><strong>By MRT</strong></td>
        <td>Station Name</td>
    </tr>
    <tr>
        <td><strong>By Taxi</strong></td>
        <td>Approximately $15-20</td>
    </tr>
</table>
```

### To Change the Map

To update the Google Map for a park:

1. Go to Google Maps website
2. Search for the park name
3. Look for an "Share" button
4. Click "Embed a map"
5. Copy the `<iframe>` code
6. Replace the old iframe in your HTML with the new code

**Note:** The iframe `src` contains special Google parameters—don't edit these manually. Always get the code from Google Maps directly.

---

## Common Edits You Might Make

### Adding a Park

```html
<!-- Copy an entire section (all the way from <section> to </section>) -->
<!-- Paste it after the last park -->
<!-- Update: h2 name, iframe src (from Google Maps), MRT/Bus info, button links -->
```

### Updating Travel Information

If transport details change (new MRT line opens, bus routes update):
1. Find the park section
2. Update the table rows with new information
3. Test that the information is accurate

### Changing Button Text

**OLD:**
```html
<a href="..." class="btn">View Location</a>
<a href="..." class="btn">Get Directions</a>
```

**NEW:**
```html
<a href="..." class="btn">See on Map</a>
<a href="..." class="btn">Navigate Here</a>
```

---

## Quick Checklist

Before considering the Directions Page complete:

- [ ] All 6 parks are listed
- [ ] Each park has an embedded Google Map that loads
- [ ] Maps are interactive (can zoom/drag)
- [ ] MRT station information is accurate and current
- [ ] Bus numbers are correct
- [ ] "View Location" button opens Google Maps
- [ ] "Get Directions" button works for navigation
- [ ] Tables display properly on mobile
- [ ] Maps are responsive (resize on smaller screens)
- [ ] No broken links
- [ ] Page layout is clean and organized

---

## Accessibility Quick Check

| Aspect | What to Check |
|--------|---------------|
| **Maps** | Can users understand location without the map (text fallback)? |
| **Tables** | Do headers clearly identify MRT vs Bus? |
| **Links** | Are buttons clearly clickable? Do they have descriptive text? |
| **Text** | Is transport info readable and clear? |
| **Mobile** | Do maps resize properly on small screens? Tables readable? |
| **Keyboard** | Can keyboard users navigate the page? Can they access links? |

---

## Troubleshooting

### Map Not Loading?
- Check that the iframe `src` URL is complete
- Make sure you're connected to the internet
- Try refreshing the page

### Button Links Don't Work?
- Make sure the `href` attribute has a complete URL
- URLs should start with `https://`
- Test the links in a new browser tab

### Transport Info Seems Wrong?
- Verify current information on official NParks website
- Check latest MRT map from Singapore MRT operator
- Verify bus routes with official bus provider

---

## Change Log

**Document Information:**
- **Last Updated:** December 2024
- **Page File:** `directions.html`
- **CSS File:** `styles/main.css**
- **Team:** Green Gems Team

**Summary:** This guide explains the Directions Page, which helps visitors navigate to each park. The page combines embedded Google Maps with practical transport information (MRT stations and bus numbers) and navigation links. Updates to transport information can be made directly in the HTML without touching the maps (maps are embedded from Google).

---

**Questions?** Review the code alongside this guide or ask a teammate!
