const question = [
    {
        question: "Which is the largest animal in the world?",
        answer: [
            { text: "elephant", Correct: false },
            { text: "Rhino", Correct: false },
            { text: "Blue Whale", Correct: true },
            { text: "Blue white shark", Correct: false },

        ]   
    },
    {
        question: "How many legs does a spider have?",
        answer: [
            { text: "10", Correct: false },
            { text: "8", Correct: true },
            { text: "6", Correct: false },
            { text: "4", Correct: false },

        ]   
    },
    {
        question: "When was World War II started?",
        answer: [
            { text: "1939", Correct: true },
            { text: "1945", Correct: false },
            { text: "1935", Correct: false },
            { text: "1940", Correct: false },

        ]   
    },
    {
        question: "When was laptop invented?",
        answer: [
            { text: "1980", Correct: false },
            { text: "1985", Correct: false },
            { text: "1987", Correct: true },
            { text: "1990", Correct: false },

        ]   
    },
    {
        question: "Who is the president of USA in 2021?",
        answer: [
            { text: "Joe Biden", Correct: true },
            { text: "Donald Trump", Correct: false },
            { text: "Barack Obama", Correct: false },
            { text: "George Bush", Correct: false },

        ]   
    },
]

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-button");
const nextButton = document.getElementById("next-btn");

let CurrentquestionIndex = 0;
let score = 0;

function startedQuiz(){
    CurrentquestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let Currentquestion = question[CurrentquestionIndex];
    let questionNo = CurrentquestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + Currentquestion.question;
    Currentquestion.answer.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButton.appendChild(button);
        if(answer.Correct){
            button.dataset.Correct = answer.Correct
        }
        button.addEventListener("click", selectAnswer);
    
     });
}
function resetState(){
    nextButton.style.display = "none";
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild);
    }
}
function selectAnswer(e){
    const seletedBtn = e.target;
    const isCorrect = seletedBtn.dataset.Correct=== "true";
    if(isCorrect){
        seletedBtn.classList.add("correct");
        score++;
    }else{
        seletedBtn.classList.add("incorrect");
    }
    Array.from(answerButton.children).forEach(button =>{
        if(button.dataset.Correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;

    });
    nextButton.style.display = "block";
}
function ShowScore(){
    resetState();
     questionElement.innerHTML = `You scored ${score} out of ${question.length}!`;
     nextButton.innerHTML = "Play Again";
     nextButton.style.display = "block";
}
function handleNextButton(){
    CurrentquestionIndex++;
    if(CurrentquestionIndex < question.length){
        showQuestion();
    }else{
        ShowScore();
    }
}

nextButton.addEventListener("click", ()=>{
    if (nextButton.innerHTML === "Play Again") {
        startedQuiz();
    } else {
        handleNextButton();
    }
});
startedQuiz();