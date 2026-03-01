const quizData = [
    {
        question: "너의 성격은?",
        options: [
            { text: "차분함", score: 1 },
            { text: "활발함", score: 2 },
            { text: "감정적임", score: 3 }
        ]
    },
    {
        question: "스트레스 받을 때 너는?",
        options: [
            { text: "혼자 쉬기", score: 1 },
            { text: "사람 만나기", score: 2 },
            { text: "폭발함", score: 3 }
        ]
    },
    {
        question: "가장 선호하는 분위기?",
        options: [
            { text: "조용하고 편안한 곳", score: 1 },
            { text: "사람 많은 곳", score: 2 },
            { text: "어디든 상관 없음", score: 3 }
        ]
    }
];

let current = 0;
let totalScore = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const quizEl = document.getElementById("quiz");
const resultEl = document.getElementById("result");
const resultText = document.getElementById("resultText");

function loadQuiz() {
    let q = quizData[current];
    questionEl.innerText = q.question;

    optionsEl.innerHTML = "";
    q.options.forEach(option => {
        const btn = document.createElement("button");
        btn.innerText = option.text;
        btn.onclick = () => {
            totalScore += option.score;
            nextBtn.disabled = false;
        };
        optionsEl.appendChild(btn);
    });

    nextBtn.disabled = true;
}

nextBtn.onclick = () => {
    current++;
    if (current < quizData.length) {
        loadQuiz();
    } else {
        showResult();
    }
};

function showResult() {
    quizEl.classList.add("hidden");
    resultEl.classList.remove("hidden");

    if (totalScore <= 4) {
        resultText.innerText = "💜 너는 차분하고 안정적인 타입!";
    } else if (totalScore <= 6) {
        resultText.innerText = "💛 너는 균형 잡힌 에너지 타입!";
    } else {
        resultText.innerText = "❤️ 너는 감정 에너지가 강한 열정 타입!";
    }
}

function restart() {
    current = 0;
    totalScore = 0;
    resultEl.classList.add("hidden");
    quizEl.classList.remove("hidden");
    loadQuiz();
}

loadQuiz();
