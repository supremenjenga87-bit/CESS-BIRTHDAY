const yesButton = document.querySelector('#yes-button');
const answerButton = document.querySelector('#answer-button');
const answerForm = document.querySelector('#answer-form');
const answerInput = document.querySelector('#answer');
const response = document.querySelector('#response');

yesButton.addEventListener('click', () => {
    response.textContent = "Yay! It's a date 😊 Let me know when you're free!";
});

answerButton.addEventListener('click', () => {
    answerForm.hidden = false;
    answerButton.setAttribute('aria-expanded', 'true');
    answerInput.focus();
});

answerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const answer = answerInput.value.trim();
    response.textContent = answer
        ? `Your answer: “${answer}”`
        : 'Write a little answer first 😊';
});
