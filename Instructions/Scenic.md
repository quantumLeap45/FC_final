# Green Gems Hybrid — Scenic Page Edit Guide

**File:** `scenic.html`
**Related Files:** `styles/main.css`, `scripts/main.js`

---

## Project Overview

The **Scenic Page** helps visitors discover parks based on their personal **preferences and interests**. Instead of picking a park randomly, visitors answer 4 questions about what they like, and the website recommends the perfect park for them. The page also shows sample photos and videos from each park.

**Tech Stack:**
- HTML5 for page structure
- CSS3 for styling and forms
- Vanilla JavaScript for preference matching logic

**Visual Tokens:**

| Color Name | Hex Code | Purpose |
|------------|----------|---------|
| **Light Green** | #A8D5A2 | Form borders, accents |
| **Dark Green** | #2E7D32 | Buttons, headings |
| **Beige** | #F5E8D0 | Form backgrounds, question containers |
| **White** | #ffffff | Result cards, text backgrounds |
| **Text** | #1F2937 | Form text |

---

## What Does This Page Do?

The Scenic Page has **three main functions:**

1. **Showcases Parks** - Displays sample photos and video links for each park
2. **Asks Preferences** - 4-question form about visitor interests
3. **Recommends Parks** - Shows personalized recommendations based on answers

---

## Page Structure Guide

### 1. Page Title (Lines 28-30)
```html
<h1>Scenic Highlights</h1>
<p>Preview the beautiful sights waiting for you.</p>
```
**What it does:** Introduces the page.

### 2. Park Gallery (Lines 32-98)

Each park card shows a sample photo and YouTube video link:

```html
<section class="section">
    <h2>MacRitchie Reservoir</h2>
    <p><strong>Highlights:</strong> TreeTop Walk (suspension bridge), Jelutong Tower.</p>

    <img src="https://upload.wikimedia.org/wikipedia/commons/1/12/MacRitchie_Reservoir_Suspension_Bridge.jpg"
         alt="Suspension bridge over forest canopy"
         style="width: 100%; border-radius: 8px; margin: 1rem 0;">

    <a href="https://www.youtube.com/watch?v=fvQnAGn1rwQ"
       target="_blank"
       class="btn">
        Watch Scenic Video
    </a>
</section>
```

**What it does:**
- Shows a park name
- Lists key highlights
- Displays a representative photo
- Provides a YouTube video link

### 3. Scenic Preference Form (Lines 101-204)

The form asks 4 questions with multiple choice answers:

```html
<form id="scenicForm">
    <!-- Question 1: Scenery type -->
    <!-- Question 2: Ideal time -->
    <!-- Question 3: Activity -->
    <!-- Question 4: Crowdedness -->
    <button type="submit" class="btn">Find My Park</button>
</form>
```

Each question follows this structure:

```html
<div class="question-group">
    <h3>1. What type of scenery appeals to you most?</h3>
    <div class="options">
        <label class="option">
            <input type="radio" name="q1" value="A" required>
            <span class="option-text">Coastal & Beachside views</span>
        </label>
        <label class="option">
            <input type="radio" name="q1" value="B">
            <span class="option-text">Hills & Mountain views</span>
        </label>
        <!-- More options... -->
    </div>
</div>
```

**Breaking it down:**

| Part | Purpose |
|------|---------|
| `<h3>` | Question text |
| `<input type="radio">` | Radio button (only one answer per question) |
| `value="A"` | Answer code (A, B, C, D) |
| `<span class="option-text">` | Answer label for display |

### 4. Results Section (Lines 206-211)

```html
<section id="resultsSection" class="section hidden">
    <h2>Recommended for You</h2>
    <div id="resultsContainer"></div>
    <button id="resetBtn" class="btn btn-secondary">Start Over</button>
</section>
```

**What it does:**
- Hidden initially (display: none)
- Shows after form submission
- Displays recommended parks
- Has a "Start Over" button to try again

---

## The Four Questions

### Question 1: Scenery Type
**Options:**
- A: Coastal & Beachside views → Recommends Coney Island, Labrador
- B: Hills & Mountain views → Recommends Bukit Timah
- C: Lakes & Waterbodies → Recommends MacRitchie
- D: Dense Forest & Greenery → Recommends Sungei Buloh, Rail Corridor
- E: Historic & Unique trails → Recommends Rail Corridor

### Question 2: Ideal Time
**Options:**
- A: Early morning (sunrise) → Scenic photo opportunity
- B: Midday (bright, clear) → Clear views
- C: Evening (sunset) → Golden hour photography
- D: Anytime → Flexible parks

### Question 3: Activity
**Options:**
- A: Photography & sightseeing → MacRitchie, Bukit Timah
- B: Relaxation & peaceful walks → Sungei Buloh, Coney Island
- C: Challenging hikes & exercise → Bukit Timah, MacRitchie
- D: Wildlife spotting → Sungei Buloh (mangrove ecosystem)

### Question 4: Crowdedness
**Options:**
- A: Quiet & secluded → Coney Island, Labrador
- B: Moderately visited → Most parks
- C: Popular & lively → MacRitchie, Bukit Timah
- D: No preference → All parks

---

## CSS Styling Explained

Key CSS classes used:

| CSS Class | What It Does |
|-----------|-------------|
| `.park-grid` | Grid container for park gallery |
| `.section` | Card styling (white bg, border) |
| `.question-group` | Groups questions with spacing |
| `.options` | Container for radio buttons |
| `.option` | Individual option styling |
| `.option input[type="radio"]` | Radio button styling |
| `.hidden` | Hides results initially (display: none) |
| `.result-card` | Result recommendation card |
| `.btn` | Submit button styling |
| `.btn-secondary` | Start Over button styling |

---

## How to Edit Scenic Preferences

### To Change a Park Photo

**OLD:**
```html
<img src="https://upload.wikimedia.org/...MacRitchie.jpg"
     alt="Suspension bridge...">
```

**NEW:**
```html
<img src="https://newimage.com/macritchie-scenic.jpg"
     alt="TreeTop Walk suspension bridge with forest view">
```

### To Change a YouTube Video Link

**OLD:**
```html
<a href="https://www.youtube.com/watch?v=fvQnAGn1rwQ"
   target="_blank"
   class="btn">
    Watch Scenic Video
</a>
```

**NEW:**
```html
<a href="https://www.youtube.com/watch?v=NEWVIDEOID"
   target="_blank"
   class="btn">
    Watch Scenic Video
</a>
```

### To Change a Question

**OLD:**
```html
<h3>1. What type of scenery appeals to you most?</h3>
```

**NEW:**
```html
<h3>1. What's your favorite scenery?</h3>
```

### To Change Answer Options

**OLD:**
```html
<label class="option">
    <input type="radio" name="q1" value="A" required>
    <span class="option-text">Coastal & Beachside views</span>
</label>
```

**NEW:**
```html
<label class="option">
    <input type="radio" name="q1" value="A" required>
    <span class="option-text">Ocean & beaches</span>
</label>
```

---

## Common Edits You Might Make

### Adding a Highlight

**OLD:**
```html
<p><strong>Highlights:</strong> TreeTop Walk, Jelutong Tower.</p>
```

**NEW:**
```html
<p><strong>Highlights:</strong> TreeTop Walk, Jelutong Tower, Ranger Station.</p>
```

### Changing Park Highlights Descriptions

Find each park's `<p><strong>Highlights:</strong>` section and update the list.

### Updating Video Links

Get new YouTube video URLs and update the `href` in the "Watch Scenic Video" buttons.

---

## Quick Checklist

Before considering the Scenic Page complete:

- [ ] All 6 parks have photos that load properly
- [ ] All 6 parks have working YouTube video links
- [ ] Highlights text is accurate for each park
- [ ] All 4 questions display clearly
- [ ] Radio buttons work (only one answer per question)
- [ ] Submit button works ("Find My Park")
- [ ] Results display after form submission
- [ ] Recommended parks make sense based on answers
- [ ] "Start Over" button resets the form
- [ ] Page works on mobile
- [ ] All links open in new tabs (target="_blank")
- [ ] Form styling looks clean and organized

---

## Accessibility Quick Check

| Aspect | What to Check |
|--------|---------------|
| **Images** | Do all images have descriptive alt text? |
| **Forms** | Are form labels clear and associated with inputs? |
| **Options** | Can keyboard users select radio buttons? |
| **Videos** | Do YouTube links have descriptive text? |
| **Results** | Are results clear and easy to understand? |
| **Mobile** | Does the form work properly on small screens? |

---

## Troubleshooting

### Form doesn't submit?
- Check that the form `id="scenicForm"` exists
- Make sure all questions have `required` attribute if needed
- Verify the submit button is inside the form

### Videos don't play?
- Check the YouTube link URL is correct
- Make sure the video ID is accurate
- Test the link in a new browser tab

### Results don't show?
- Check that the form submission is detected
- Verify that results logic calculates recommendations
- Make sure `#resultsSection` exists in HTML

---

## Change Log

**Document Information:**
- **Last Updated:** December 2024
- **Page File:** `scenic.html`
- **CSS File:** `styles/main.css`
- **JavaScript File:** `scripts/main.js` (if recommendations use logic)
- **Team:** Green Gems Team

**Summary:** This guide explains the Scenic Page, which showcases park photos and videos, then recommends parks based on visitor preferences. The form uses 4 multiple-choice questions (scenery type, ideal time, activity, crowdedness) to match visitors with appropriate parks. Both the gallery and form are pure HTML/CSS—no JavaScript logic is required unless the recommendations are calculated dynamically.

---

**Questions?** Review the code alongside this guide or ask a teammate!
