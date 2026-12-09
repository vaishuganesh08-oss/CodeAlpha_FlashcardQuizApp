let flashcards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS stands for Cascading Style Sheets."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language used to make websites interactive."
    }
];

let currentIndex = 0;

const question = document.getElementById("question");
const answer = document.getElementById("answer");
const showAnswer = document.getElementById("showAnswer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const cardNumber = document.getElementById("cardNumber");

const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");

function displayCard() {
    if (flashcards.length === 0) {
        question.textContent = "No flashcards available!";
        answer.textContent = "";
        answer.style.display = "none";
        cardNumber.textContent = "0 / 0";
        return;
    }

    question.textContent = flashcards[currentIndex].question;
    answer.textContent = flashcards[currentIndex].answer;

    answer.style.display = "none";
    showAnswer.textContent = "Show Answer";

    cardNumber.textContent =
        (currentIndex + 1) + " / " + flashcards.length;
}

showAnswer.addEventListener("click", function() {
    if (answer.style.display === "none") {
        answer.style.display = "block";
        showAnswer.textContent = "Hide Answer";
    } else {
        answer.style.display = "none";
        showAnswer.textContent = "Show Answer";
    }
});

nextBtn.addEventListener("click", function() {
    if (flashcards.length === 0) return;

    currentIndex = (currentIndex + 1) % flashcards.length;
    displayCard();
});

prevBtn.addEventListener("click", function() {
    if (flashcards.length === 0) return;

    currentIndex =
        (currentIndex - 1 + flashcards.length) % flashcards.length;

    displayCard();
});

document.getElementById("addBtn").addEventListener("click", function() {
    let q = questionInput.value.trim();
    let a = answerInput.value.trim();

    if (q === "" || a === "") {
        alert("Please enter both question and answer!");
        return;
    }

    flashcards.push({
        question: q,
        answer: a
    });

    currentIndex = flashcards.length - 1;

    questionInput.value = "";
    answerInput.value = "";

    displayCard();
    alert("Flashcard added successfully!");
});

document.getElementById("editBtn").addEventListener("click", function() {
    if (flashcards.length === 0) {
        alert("No flashcard to edit!");
        return;
    }

    let q = questionInput.value.trim();
    let a = answerInput.value.trim();

    if (q === "" || a === "") {
        alert("Enter the new question and answer!");
        return;
    }

    flashcards[currentIndex] = {
        question: q,
        answer: a
    };

    questionInput.value = "";
    answerInput.value = "";

    displayCard();
    alert("Flashcard updated successfully!");
});

document.getElementById("deleteBtn").addEventListener("click", function() {
    if (flashcards.length === 0) {
        alert("No flashcard to delete!");
        return;
    }

    flashcards.splice(currentIndex, 1);

    if (currentIndex >= flashcards.length) {
        currentIndex = Math.max(0, flashcards.length - 1);
    }

    displayCard();
    alert("Flashcard deleted successfully!");
});

displayCard();
