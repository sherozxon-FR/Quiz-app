const questions = [



    {
        question: "What does HTML stand for?",
        answers: [
            { text: "Hyper Text Pre Processor", correct: false },
            { text: "Hyper Text Markup Language", correct: true },
            { text: "Hyper Text Multiple Language", correct: false },
            { text: "Hyper Tool Multi Language", correct: false }
        ]
    },
    {
        question: "Which of the following is a correct way to declare a variable in JavaScript?",
        answers: [
            { text: "var x = 10;", correct: true },
            { text: "variable x = 10;", correct: false },
            { text: "int x = 10;", correct: false },
            { text: "let 10 = x;", correct: false }
        ]
    },
    {
        question: "How do you write comment in Python?",
        answers: [
            { text: "// This is a comment ", correct: false },
            { text: "# This is a comment", correct: true },
            { text: "/* This is a comment */", correct: false },
            { text: "<!-- This is a comment -->", correct: false }
        ]
    },
    {
        question: "What does CSS stand for?",
        answers: [
            { text: "Cascading Style Sheets", correct: true },
            { text: "Colorful Style Sheets", correct: false },
            { text: "Computer Style Sheets", correct: false },
            { text: "Cascading Simple Sheets", correct: false }
        ]
    },
    {
        question: "In JavaScript, how do you create a function?",
        answers: [
            { text: "create function myFunction()", correct: false },
            { text: "def function myFunction()", correct: false },
            { text: "func myFunction()", correct: false },
            { text: "function myFunction()", correct: true }
        ]
    }


]

const questionElement = document.getElementById('question')
const answerButtons = document.getElementById('answer-buttons')
const NextBtn = document.getElementById('next-btn')


let currentQuestionsIndex = 0
let score = 0

function startQuiz() {
    currentQuestionsIndex = 0
    score = 0
    NextBtn.innerHTML = 'NEXT'
    ShowQuestion()

}

function ShowQuestion() {
    resetState()
    let cureentQuestion = questions[currentQuestionsIndex]  // bu qism currentQuestion ni aniqlaydi yani index orqali savolni oladi

    let questionNO = currentQuestionsIndex + 1   // bu qism esa savolni raqamini hisoblaydi yani 1 dan boshlaydi
    questionElement.innerHTML = questionNO + ". " + cureentQuestion.question // bu qism esa display ga savolni chiqaradi 

    cureentQuestion.answers.forEach(answer => {  // bu qism esa har bir javob uchun tugma yaratadi va javoblarni display ga chiqaradi
        const button = document.createElement('button')
        button.innerHTML = answer.text
        button.classList.add('btn')
        answerButtons.appendChild(button)

        if (answer.correct) { // bu qism esa to'g'ri javobni belgilaydi
            button.dataset.correct = answer.correct // data atributi orqali to'g'ri javobni saqlaydi
        }
        button.addEventListener('click', selectAnswer) // bu qism esa har bir tugmaga click event listener qo'shadi
    })

}


function resetState() { // bu qism esa keyingi savolga o'tishda oldingi savol va javoblarni tozalaydi
    NextBtn.style.display = 'none'
    while (answerButtons.firstChild) { // bu qism esa javob tugmalarini tozalaydi
        answerButtons.removeChild(answerButtons.firstChild) // answerButtons ning birinchi bolagini olib tashlaydi
    }


}

function selectAnswer(e) { // bu qism esa javob tanlanganida ishlaydi
    const selectedBtn = e.target // tanlangan tugmani oladi
    const isCorrect = selectedBtn.dataset.correct === "true" // tanlangan tugmaning to'g'riligini tekshiradi
    if (isCorrect) { // agar to'g'ri bo'lsa
        selectedBtn.classList.add('correct') // tugmaga to'g'ri klassini qo'shadi
        score++ // ballni oshiradi
    } else {
        selectedBtn.classList.add('incorrect') // agar noto'g'ri bo'lsa tugmaga noto'g'ri klassini qo'shadi
    }

    Array.from(answerButtons.children).forEach(button => { // bu qism esa barcha tugmalarni tekshiradi va to'g'ri javobni ko'rsatadi
        if (button.dataset.correct === "true") { // agar tugma to'g'ri bo'lsa
            button.classList.add('correct') // tugmaga to'g'ri klassini qo'shadi
        }
        button.disabled = true // barcha tugmalarni o'chiradi

    })
    NextBtn.style.display = 'block' // keyingi tugmani ko'rsatadi


}
NextBtn.addEventListener('click', () => {   // bu qism esa keyingi tugmani bosganda ishlaydi
    currentQuestionsIndex++ // currentQuestionsIndex ni oshiradi
    if (currentQuestionsIndex < questions.length) { // agar currentQuestionsIndex savollar sonidan kam bo'lsa
        ShowQuestion() // keyingi savolni ko'rsatadi
    } else {
        showScore() // aks holda ballarni ko'rsatadi
    }
})

function showScore() { // bu qism esa ballarni ko'rsatadi
    resetState() // holatni tozalaydi
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!` // ballarni ko'rsatadi
    NextBtn.innerHTML = 'Restart'  // tugmani restart ga o'zgartiradi
    NextBtn.style.display = 'block' // tugmani ko'rsatadi
    NextBtn.onclick = restartQuiz // tugmani bosganda restartQuiz funksiyasini chaqiradi
}

function restartQuiz() {    // bu qism esa quizni qayta boshlaydi
    currentQuestionsIndex = 0; // currentQuestionsIndex ni 0 ga o'rnatadi
    score = 0; // ballni 0 ga o'rnatadi
    NextBtn.innerHTML = 'NEXT'; // tugmani NEXT ga o'zgartiradi 
    NextBtn.onclick = null; // tugmani bosganda hech narsa qilmasligini ta'minlaydi
    startQuiz(); // quizni boshlaydi
}



startQuiz() // quizni boshlaydi