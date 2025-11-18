# Quiz App JavaScript KODI TUSHUNTIRISHI

Quyida quiz (test) dasturining JavaScript kodi va har bir qismi oddiy, boshlovchi dasturchi uchun tushunarli qilib izohlangan.

---

## 1. Savollar Massivi

```js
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
    // ... boshqa savollar ...
]
```
**Izoh:**
- `questions` massivida har bir savol va uning javoblari saqlanadi.
- Har bir javobda `text` (matn) va `correct` (to'g'ri yoki noto'g'ri) bor.

---

## 2. HTML elementlarni olish

```js
const questionElement = document.getElementById('question')
const answerButtons = document.getElementById('answer-buttons')
const NextBtn = document.getElementById('next-btn')
```
**Izoh:**
- HTML fayldagi savol, javoblar va "NEXT" tugmasini JavaScript o'zgaruvchilariga biriktiradi.

---

## 3. Dastlabki o'zgaruvchilar

```js
let currentQuestionsIndex = 0
let score = 0
```
**Izoh:**
- `currentQuestionsIndex` — hozirgi savol indeksi.
- `score` — to'plangan ball.

---

## 4. startQuiz() funksiyasi

```js
function startQuiz() {
    currentQuestionsIndex = 0
    score = 0
    NextBtn.innerHTML = 'NEXT'
    ShowQuestion()
}
```
**Izoh:**
- Testni boshlaydi, indeks va ballni 0 ga o'rnatadi, birinchi savolni chiqaradi.

---

## 5. ShowQuestion() funksiyasi

```js
function ShowQuestion() {
    resetState()
    let cureentQuestion = questions[currentQuestionsIndex]
    let questionNO = currentQuestionsIndex + 1
    questionElement.innerHTML = questionNO + ". " + cureentQuestion.question
    cureentQuestion.answers.forEach(answer => {
        const button = document.createElement('button')
        button.innerHTML = answer.text
        button.classList.add('btn')
        answerButtons.appendChild(button)
        if (answer.correct) {
            button.dataset.correct = answer.correct
        }
        button.addEventListener('click', selectAnswer)
    })
}
```
**Izoh:**
- Hozirgi savol va javoblarni ekranga chiqaradi.
- Har bir javob uchun tugma yaratadi va unga click hodisasi biriktiradi.

---

## 6. resetState() funksiyasi

```js
function resetState() {
    NextBtn.style.display = 'none'
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild)
    }
}
```
**Izoh:**
- Yangi savol chiqishidan oldin eski javob tugmalarini va "NEXT" tugmasini tozalaydi.

---

## 7. selectAnswer(e) funksiyasi

```js
function selectAnswer(e) {
    const selectedBtn = e.target
    const isCorrect = selectedBtn.dataset.correct === "true"
    if (isCorrect) {
        selectedBtn.classList.add('correct')
        score++
    } else {
        selectedBtn.classList.add('incorrect')
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add('correct')
        }
        button.disabled = true
    })
    NextBtn.style.display = 'block'
}
```
**Izoh:**
- Foydalanuvchi javobni tanlaganda, to'g'ri yoki noto'g'ri javobni rang bilan ko'rsatadi.
- Barcha tugmalarni bloklaydi va "NEXT" tugmasini ko'rsatadi.

---

## 8. NextBtn uchun hodisa

```js
NextBtn.addEventListener('click', () => {
    currentQuestionsIndex++
    if (currentQuestionsIndex < questions.length) {
        ShowQuestion()
    } else {
        showScore()
    }
})
```
**Izoh:**
- "NEXT" tugmasi bosilganda keyingi savol chiqadi yoki test tugasa natijani ko'rsatadi.

---

## 9. showScore() funksiyasi

```js
function showScore() {
    resetState()
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`
    NextBtn.innerHTML = 'Restart'
    NextBtn.style.display = 'block'
    NextBtn.onclick = restartQuiz
}
```
**Izoh:**
- Test tugaganda, foydalanuvchining natijasini ko'rsatadi va "Restart" tugmasini chiqaradi.

---

## 10. restartQuiz() funksiyasi

```js
function restartQuiz() {
    currentQuestionsIndex = 0;
    score = 0;
    NextBtn.innerHTML = 'NEXT';
    NextBtn.onclick = null;
    startQuiz();
}
```
**Izoh:**
- "Restart" tugmasi bosilganda testni boshidan boshlaydi.

---

## 11. startQuiz() chaqiruv

```js
startQuiz()
```
**Izoh:**
- Dastur ishga tushganda test avtomatik boshlanadi.

---

## Xulosa

Bu kod oddiy quiz (test) dasturini yaratadi. Har bir qism izohlangan va boshlovchi dasturchi uchun tushunarli. Agar kodga o'zgartirish yoki savol bo'lsa, bemalol so'rang!
