// ===== BACK-TO-TOP BUTTON =====
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
        backToTopBtn.style.display = 'block';
    } else {
        backToTopBtn.style.display = 'none';
    }
});

backToTopBtn.addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== RATING FORM =====
const ratingForm = document.getElementById('ratingForm');
const ratingCircles = document.querySelectorAll('.rating-circle');
const ratingValue = document.getElementById('ratingValue');
const ratingLabel = document.getElementById('ratingLabel');
const successPopup = document.getElementById('successPopup');
const popupClose = document.getElementById('popupClose');

if (ratingForm) {
    ratingCircles.forEach(circle => {
        circle.addEventListener('click', function (e) {
            e.preventDefault();
            ratingCircles.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            const rating = this.getAttribute('data-rating');
            ratingValue.value = rating;
            ratingLabel.textContent = 'You selected: ' + rating + ' star' + (rating > 1 ? 's' : '');
            ratingLabel.classList.remove('error');
            ratingLabel.classList.add('selected');
        });
    });

    ratingForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const rating = ratingValue.value;
        if (!rating) {
            ratingLabel.textContent = 'Please select a rating before submitting';
            ratingLabel.classList.add('error');
            ratingLabel.classList.remove('selected');
            return;
        }

        successPopup.classList.add('show');
        const autoHideTimeout = setTimeout(() => {
            successPopup.classList.remove('show');
        }, 3000);

        popupClose.addEventListener('click', function () {
            clearTimeout(autoHideTimeout);
            successPopup.classList.remove('show');
        }, { once: true });

        setTimeout(() => {
            ratingForm.reset();
            ratingCircles.forEach(c => c.classList.remove('active'));
            ratingValue.value = '';
            ratingLabel.textContent = 'Please select a rating';
            ratingLabel.classList.remove('selected', 'error');
        }, 500);
    });
}

// ===== QUIZ FORM =====
const quizForm = document.getElementById('quizForm');
const quizResults = document.getElementById('quizResults');
const scoreDisplay = document.getElementById('scoreDisplay');
const resultsList = document.getElementById('resultsList');
const resetBtn = document.getElementById('resetQuiz');

const answers = {
    q1: 'yes',
    q2: 'no',
    q3: 'yes',
    q4: 'no',
    q5: 'no',
    q6: 'yes'
};

const questions = [
    'Should you check the weather before going on a trail?',
    'Is it safe to go hiking when the weather is stormy or rainy?',
    'Should you bring at least 500ml of water on every trail?',
    'Is it okay to feed wild animals you encounter on the trail?',
    'Should you go to a trail wearing sandals instead of covered shoes?',
    'Should you always stay on designated trails when hiking?'
];

const explanations = {
    q1: { correct: 'Yes', reason: 'Always check the weather before hiking. Avoid storms and lightning as they pose serious safety risks.' },
    q2: { correct: 'No', reason: 'Never hike in stormy or rainy weather. Lightning is a serious hazard, and rain makes trails slippery and dangerous.' },
    q3: { correct: 'Yes', reason: 'Always bring water (at least 500ml per person). Staying hydrated is essential for your safety and well-being.' },
    q4: { correct: 'No', reason: 'Never feed wild animals. It disrupts their natural behavior and can make them aggressive toward humans.' },
    q5: { correct: 'No', reason: 'Always wear covered shoes on trails. Sandals do not protect your feet from injuries, insects, and uneven terrain.' },
    q6: { correct: 'Yes', reason: 'Always stay on designated trails. This prevents you from getting lost and helps protect the natural environment.' }
};

if (quizForm) {
    quizForm.addEventListener('submit', function (e) {
        e.preventDefault();

        let score = 0;
        const wrongAnswers = [];

        for (let i = 1; i <= 6; i++) {
            const questionId = 'q' + i;
            const userAnswer = document.querySelector('input[name="' + questionId + '"]:checked');

            if (userAnswer && userAnswer.value === answers[questionId]) {
                score++;
            } else if (userAnswer) {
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

        displayResults(score, wrongAnswers);
    });

    function displayResults(score, wrongAnswers) {
        quizForm.style.display = 'none';
        quizResults.style.display = 'block';
        scoreDisplay.textContent = 'You got ' + score + '/6 correct!';

        if (wrongAnswers.length === 0) {
            resultsList.innerHTML = '<p><strong>Perfect! You aced the safety quiz!</strong></p>';
        } else {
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

    resetBtn.addEventListener('click', function () {
        quizForm.reset();
        quizForm.style.display = 'block';
        quizResults.style.display = 'none';
        scoreDisplay.textContent = 'You got 0/6 correct!';
        resultsList.innerHTML = '';
    });
}

// ===== SCENIC PREFERENCE FORM =====
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('scenicForm');
    const resultsSection = document.getElementById('resultsSection');
    const resultsContainer = document.getElementById('resultsContainer');
    const resetBtn = document.getElementById('resetBtn');

    if (form) {
        // Park Data
        const parks = [
            { id: 'macritchie', name: 'MacRitchie Reservoir', score: 0, reasons: [] },
            { id: 'bukittimah', name: 'Bukit Timah Nature Reserve', score: 0, reasons: [] },
            { id: 'railcorridor', name: 'Rail Corridor (Central)', score: 0, reasons: [] },
            { id: 'coneyisland', name: 'Coney Island Park', score: 0, reasons: [] },
            { id: 'sungeibuloh', name: 'Sungei Buloh Wetland Reserve', score: 0, reasons: [] },
            { id: 'labrador', name: 'Labrador Nature Reserve', score: 0, reasons: [] }
        ];

        // Scoring Logic
        const scoring = {
            q1: { // Scenery
                'A': ['coneyisland', 'labrador'], // Coastal
                'B': ['bukittimah'], // Hills
                'C': ['macritchie', 'sungeibuloh'], // Lakes
                'D': ['macritchie', 'bukittimah', 'railcorridor', 'coneyisland', 'sungeibuloh', 'labrador'], // Forest (All)
                'E': ['railcorridor', 'macritchie', 'labrador'] // Historic
            },
            q2: { // Time
                'A': ['macritchie', 'bukittimah', 'railcorridor', 'coneyisland', 'sungeibuloh', 'labrador'], // Morning (All)
                'B': ['macritchie'], // Midday
                'C': ['macritchie', 'railcorridor', 'coneyisland', 'labrador'], // Evening
                'D': ['railcorridor', 'sungeibuloh'] // Anytime
            },
            q3: { // Activity
                'A': ['railcorridor', 'labrador', 'macritchie', 'coneyisland'], // Photography
                'B': ['coneyisland', 'sungeibuloh', 'labrador'], // Relaxation
                'C': ['macritchie', 'bukittimah', 'railcorridor'], // Hiking
                'D': ['bukittimah', 'sungeibuloh', 'macritchie', 'coneyisland'] // Wildlife
            },
            q4: { // Crowd
                'A': ['sungeibuloh', 'labrador'], // Quiet
                'B': ['railcorridor', 'coneyisland'], // Moderate
                'C': ['bukittimah', 'macritchie'], // Popular
                'D': ['macritchie', 'bukittimah', 'railcorridor', 'coneyisland', 'sungeibuloh', 'labrador'] // No preference (All)
            }
        };

        // Answer Text Mapping for "Why it matches"
        const answerText = {
            q1: {
                'A': 'you love coastal views',
                'B': 'you enjoy hill and mountain views',
                'C': 'you prefer lakes and waterbodies',
                'D': 'you love dense forest greenery',
                'E': 'you are interested in historic trails'
            },
            q2: {
                'A': 'it is great for early mornings',
                'B': 'it is good for midday visits',
                'C': 'it is beautiful in the evening',
                'D': 'it is flexible for anytime visits'
            },
            q3: {
                'A': 'it offers great photography spots',
                'B': 'it is perfect for relaxation',
                'C': 'it offers challenging hikes',
                'D': 'it is excellent for wildlife spotting'
            },
            q4: {
                'A': 'it is quiet and secluded',
                'B': 'it is moderately visited',
                'C': 'it is a popular and lively spot',
                'D': 'it accommodates any crowd preference'
            }
        };

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Reset scores
            parks.forEach(park => {
                park.score = 0;
                park.reasons = [];
            });

            // Get user answers
            const formData = new FormData(form);
            const answers = {
                q1: formData.get('q1'),
                q2: formData.get('q2'),
                q3: formData.get('q3'),
                q4: formData.get('q4')
            };

            // Calculate scores
            for (const [question, answer] of Object.entries(answers)) {
                if (answer && scoring[question][answer]) {
                    const matchedParks = scoring[question][answer];
                    matchedParks.forEach(parkId => {
                        const park = parks.find(p => p.id === parkId);
                        if (park) {
                            park.score++;
                            park.reasons.push(answerText[question][answer]);
                        }
                    });
                }
            }

            // Sort by score (descending)
            parks.sort((a, b) => b.score - a.score);

            // Get top results (highest score)
            const maxScore = parks[0].score;
            const topParks = parks.filter(p => p.score === maxScore);

            // Display results
            displayResults(topParks);
        });

        function displayResults(topParks) {
            resultsContainer.innerHTML = '';

            if (topParks.length === 0) {
                resultsContainer.innerHTML = '<p>No perfect match found based on your exact choices, but all our parks are worth a visit!</p>';
            } else {
                topParks.forEach(park => {
                    const card = document.createElement('div');
                    card.className = 'result-card';

                    // Format reasons list
                    const reasonsList = park.reasons.map(r => `<li>${r}</li>`).join('');

                    card.innerHTML = `
                        <h3>${park.name}</h3>
                        <p class="match-reason"><strong>Match Score: ${park.score}/4</strong></p>
                        <p>Why it matches:</p>
                        <ul>${reasonsList}</ul>
                        <a href="directions.html" class="btn">Get Directions</a>
                    `;
                    resultsContainer.appendChild(card);
                });
            }

            resultsSection.classList.remove('hidden');

            // Scroll to results
            resultsSection.scrollIntoView({ behavior: 'smooth' });
        }

        resetBtn.addEventListener('click', () => {
            form.reset();
            resultsSection.classList.add('hidden');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});
