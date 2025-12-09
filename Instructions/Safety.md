# Green Gems Hybrid — Safety Page Edit Guide

**File:** `safety.html`
**Related Files:** `styles/main.css`, `scripts/main.js`

---

## Project Overview

The **Safety Page** educates visitors about proper **trail safety and etiquette** before they visit Singapore's nature parks. It includes important safety tips and an **interactive 6-question quiz** that tests visitors' knowledge and provides explanations for correct answers.

**Tech Stack:**
- HTML5 for page structure
- CSS3 for styling (cards, quizzes, results)
- Vanilla JavaScript for quiz logic and scoring

**Visual Tokens:**

| Color Name | Hex Code | Purpose |
|------------|----------|---------|
| **Light Green** | #A8D5A2 | Borders, question backgrounds |
| **Dark Green** | #2E7D32 | Buttons, headings, correct answers |
| **Beige** | #F5E8D0 | Background, question containers |
| **Red** | #d32f2f | Incorrect answer feedback |
| **White** | #ffffff | Text on dark, card backgrounds |

---

## What Does This Page Do?

The Safety Page has **two main functions:**

1. **Educates Visitors** - Shows important safety tips with an image about preparation
2. **Tests Knowledge** - Interactive quiz where visitors answer 6 yes/no questions about trail safety

---

## Page Structure Guide

### 1. Page Title (Lines 28-30)
```html
<h1>Safety & Etiquette</h1>
<p>Keep yourself and nature safe.</p>
```
**What it does:** Introduces the topic.

### 2. Safety Preparation Section (Lines 32-52)

```html
<div class="section safety-container">
    <div class="safety-text">
        <h2>Safety Preparation</h2>
        <ul>
            <li>Check weather before you go; avoid storms and lightning.</li>
            <li>Pack water (at least 500ml per person)...</li>
            <li>Wear covered shoes; stay on designated trails.</li>
            <li>Respect wildlife; do not feed animals.</li>
            <li>Know your route; use official park pages and maps.</li>
        </ul>
        <p>Make sure to be aware of your surroundings...</p>
    </div>

    <div class="safety-image">
        <img src="image-url" alt="Safety preparation...">
    </div>
</div>
```

**What it does:**
- Left side: List of 5 important safety tips
- Right side: Image showing safety/preparation
- On mobile: Stacks vertically (text first, then image)

### 3. Quiz Section (Lines 55-156)

The quiz consists of:

```html
<section class="section quiz-section">
    <h2>Test Your Safety Knowledge</h2>
    <p>Answer the following questions...</p>

    <form id="quizForm" class="quiz-form">
        <!-- 6 quiz questions here -->
    </form>

    <!-- Results shown after submit -->
    <div id="quizResults" style="display: none;">
        <h3 id="scoreDisplay">You got 0/6 correct!</h3>
        <div id="resultsList"></div>
        <button id="resetQuiz" class="btn btn-reset">Try Again</button>
    </div>
</section>
```

### 4. Individual Quiz Questions

Each question looks like this:

```html
<div class="quiz-question">
    <p class="question-text"><strong>Q1: Should you check the weather before going on a trail?</strong></p>

    <div class="quiz-options">
        <label class="quiz-option">
            <input type="radio" name="q1" value="yes" required>
            <span>Yes</span>
        </label>

        <label class="quiz-option">
            <input type="radio" name="q1" value="no">
            <span>No</span>
        </label>
    </div>
</div>
```

**What it does:**
- Shows the question in bold
- Provides two radio button options (Yes/No)
- Radio buttons are grouped by name (q1, q2, etc.)
- Only one answer can be selected per question

---

## How JavaScript Makes the Quiz Work

The JavaScript in `scripts/main.js` handles all quiz logic. Here's how it works:

### Step 1: Setting Up Correct Answers

```javascript
const answers = {
    q1: 'yes',    // Question 1: Correct answer is Yes
    q2: 'no',     // Question 2: Correct answer is No
    q3: 'yes',    // Question 3: Correct answer is Yes
    q4: 'no',     // Question 4: Correct answer is No
    q5: 'yes',    // Question 5: Correct answer is Yes
    q6: 'yes'     // Question 6: Correct answer is Yes
};
```

**What it does:** Stores the correct answer for each question (yes or no).

### Step 2: Setting Up Explanations

```javascript
const explanations = {
    q1: {
        correct: 'Yes',
        reason: 'Always check the weather before hiking. Avoid storms...'
    },
    q2: {
        correct: 'No',
        reason: 'Never hike in stormy or rainy weather. Lightning is...'
    },
    // ... more explanations ...
};
```

**What it does:** Provides the correct answer and a reason for each question.

### Step 3: When Visitor Submits the Quiz

```javascript
quizForm.addEventListener('submit', function (e) {
    e.preventDefault();  // Stop form from refreshing the page

    let score = 0;  // Start with 0 correct answers
    const wrongAnswers = [];  // Array to store wrong answers

    // Loop through all 6 questions (q1 through q6)
    for (let i = 1; i <= 6; i++) {
        const questionId = 'q' + i;

        // Get the user's selected answer
        const userAnswer = document.querySelector('input[name="' + questionId + '"]:checked');

        // Check if their answer matches the correct answer
        if (userAnswer && userAnswer.value === answers[questionId]) {
            score++;  // Add 1 to correct count
        } else if (userAnswer) {
            // If they answered wrong, save their answer for feedback
            wrongAnswers.push({
                id: questionId,
                number: i,
                question: questions[i - 1],
                userAnswer: userAnswer.value === 'yes' ? 'Yes' : 'No',
                correctAnswer: explanations[questionId].correct,
                reason: explanations[questionId].reason
            });
        }
    }

    // Show results
    displayResults(score, wrongAnswers);
});
```

**In plain English:**
- Counts how many answers are correct
- Saves wrong answers with feedback
- Displays the score and feedback

### Step 4: Showing Results

```javascript
function displayResults(score, wrongAnswers) {
    // Hide the quiz form
    quizForm.style.display = 'none';

    // Show the results section
    quizResults.style.display = 'block';

    // Display the score like "You got 4/6 correct!"
    scoreDisplay.textContent = 'You got ' + score + '/6 correct!';

    if (wrongAnswers.length === 0) {
        // If they got all correct
        resultsList.innerHTML = '<p><strong>Perfect! You aced the safety quiz!</strong></p>';
    } else {
        // Show feedback for each wrong answer
        let resultsHTML = '<p><strong>Here are the questions you got wrong:</strong></p>';

        wrongAnswers.forEach(wrong => {
            resultsHTML += '<div class="result-item">' +
                '<p><strong>Q' + wrong.number + ': ' + wrong.question + '</strong></p>' +
                '<p>Your answer: <span class="result-answer">' + wrong.userAnswer + '</span> (incorrect)</p>' +
                '<p>Correct answer: <span class="result-correct">' + wrong.correctAnswer + '</span></p>' +
                '<p><strong>Why:</strong> ' + wrong.reason + '</p>' +
                '</div>';
        });

        resultsList.innerHTML = resultsHTML;
    }
}
```

**In plain English:**
- Hides the quiz and shows results
- Displays the score
- If perfect: shows congratulations
- If wrong answers: shows which ones were wrong and why

### Step 5: Try Again Button

```javascript
resetBtn.addEventListener('click', function() {
    quizForm.reset();  // Clear all selected answers
    quizForm.style.display = 'block';  // Show quiz again
    quizResults.style.display = 'none';  // Hide results
    resultsList.innerHTML = '';  // Clear results text
    scoreDisplay.textContent = 'You got 0/6 correct!';  // Reset score display
});
```

**In plain English:** When "Try Again" is clicked, the quiz resets and visitors can answer again.

---

## CSS Styling Explained

Key CSS classes that make this page work:

| CSS Class | What It Does |
|-----------|-------------|
| `.safety-container` | Two-column layout (text + image) |
| `.quiz-section` | Container for entire quiz |
| `.quiz-form` | Form styling |
| `.quiz-question` | Individual question styling (beige bg, green border) |
| `.quiz-option` | Radio button and label styling |
| `.quiz-options` | Flex container for Yes/No options |
| `.quiz-results` | Results display styling |
| `.result-item` | Individual wrong answer feedback |
| `.result-answer` | Wrong answer highlighting (red) |
| `.result-correct` | Correct answer highlighting (green) |

---

## How to Edit Safety Information

### To Change a Safety Tip

**OLD:**
```html
<li>Check weather before you go; avoid storms and lightning.</li>
```

**NEW:**
```html
<li>Always carry a whistle; avoid hiking alone after dark.</li>
```

### To Change the Safety Image

**OLD:**
```html
<img src="old-image-url" alt="Safety preparation...">
```

**NEW:**
```html
<img src="new-image-url" alt="Safety preparation and trail etiquette...">
```

### To Change a Quiz Question

**OLD:**
```html
<p class="question-text"><strong>Q1: Should you check the weather before going on a trail?</strong></p>
```

**NEW:**
```html
<p class="question-text"><strong>Q1: Should you hike alone on unfamiliar trails?</strong></p>
```

### To Change the Correct Answer

1. Change the HTML radio button (what visitors see)
2. Update the JavaScript answers object in `scripts/main.js`

**In HTML:**
```html
<!-- If changing Q1 from "Yes" to "No" correct -->
<input type="radio" name="q1" value="no">  <!-- Change from value="yes" -->
```

**In JavaScript:**
```javascript
const answers = {
    q1: 'no',  // Change from 'yes'
};
```

**Very Important:** Always change BOTH the HTML and JavaScript, or the quiz won't work correctly!

### To Change the Explanation for a Wrong Answer

**OLD** (in JavaScript):
```javascript
q1: {
    correct: 'Yes',
    reason: 'Always check the weather before hiking to avoid dangerous conditions.'
}
```

**NEW:**
```javascript
q1: {
    correct: 'Yes',
    reason: 'Always check weather forecasts and avoid hiking during storms.'
}
```

---

## Common Edits You Might Make

### Adding a New Question

1. Add HTML for the question
2. Add the question text to the JavaScript `questions` array
3. Add the correct answer to the JavaScript `answers` object
4. Add the explanation to the JavaScript `explanations` object
5. Change the loop from `for (let i = 1; i <= 6; i++)` to `for (let i = 1; i <= 7; i++)`

### Changing All Correct Answers to "Yes"

```javascript
const answers = {
    q1: 'yes',
    q2: 'yes',
    q3: 'yes',
    q4: 'yes',
    q5: 'yes',
    q6: 'yes'
};
```

---

## Quick Checklist

Before considering the Safety Page complete:

- [ ] Safety tips list is readable and accurate
- [ ] Safety image displays properly
- [ ] All 6 quiz questions are visible
- [ ] Radio buttons for Yes/No work
- [ ] Can select only one answer per question
- [ ] Submit button works
- [ ] Score displays correctly after submit (e.g., "You got 4/6 correct!")
- [ ] Wrong answers show with explanations
- [ ] Correct answers are actually correct (verify in JavaScript)
- [ ] "Try Again" button resets the quiz
- [ ] Can take quiz multiple times
- [ ] Page works on mobile
- [ ] All text is readable

---

## Accessibility Quick Check

| Aspect | What to Check |
|--------|---------------|
| **Forms** | Can keyboard users select radio buttons? Are labels associated with inputs? |
| **Questions** | Are questions clearly worded and easy to understand? |
| **Results** | Are correct/incorrect answers visually distinct? (not just color) |
| **Feedback** | Are explanations clear and helpful? |
| **Mobile** | Do options stack properly on small screens? |
| **Navigation** | Can users easily take the quiz again? |

---

## Troubleshooting

### Quiz doesn't score correctly?
- Check that the JavaScript `answers` object matches the correct answers
- Make sure question IDs in HTML (q1, q2, etc.) match JavaScript

### Results don't show?
- Make sure the `displayResults` function is being called
- Check that `quizResults` div has `style="display: none;"` initially

### Try Again button doesn't work?
- Check that the button ID is `resetQuiz` in HTML
- Make sure the reset logic is in JavaScript

---

## Change Log

**Document Information:**
- **Last Updated:** December 2024
- **Page File:** `safety.html`
- **CSS File:** `styles/main.css`
- **JavaScript File:** `scripts/main.js`
- **Team:** Green Gems Team

**Summary:** This guide explains the Safety Page, which includes safety tips and an interactive 6-question yes/no quiz. JavaScript handles all quiz logic: checking answers, calculating scores, and providing detailed feedback. To change questions or answers, you must update both the HTML (what visitors see) and JavaScript (the logic).

---

**Questions?** Review the code alongside this guide or ask a teammate!
