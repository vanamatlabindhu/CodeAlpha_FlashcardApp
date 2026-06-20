let flashcards = [
    { question: "What is HTML?", answer: "Markup Language" },
    { question: "What is CSS?", answer: "Styling Language" },
    { question: "What is JS?", answer: "Programming Language" }
];

let index = 0;

function showCard() {
    document.getElementById("question").innerText = flashcards[index].question;
    document.getElementById("answer").style.display = "none";
}

function showAnswer() {
    let ans = document.getElementById("answer");
    ans.innerText = flashcards[index].answer;
    ans.style.display = "block";
}

function nextCard() {
    index = (index + 1) % flashcards.length;
    showCard();
}

function prevCard() {
    index = (index - 1 + flashcards.length) % flashcards.length;
    showCard();
}

// Load first card
showCard();
