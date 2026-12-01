const soundClick = new Audio("assets/sounds/click.mp3");
const soundCorrect = new Audio("assets/sounds/correct.mp3");
const soundWrong = new Audio("assets/sounds/wrong.mp3");
const soundWin = new Audio("assets/sounds/win.mp3");
const questions = [
    {
        question: "Apa yang dimaksud dengan phishing?",
        answers: [
            "Penipuan untuk mencuri data pribadi",
            "Membersihkan komputer",
            "Mempercepat internet",
            "Membuat website"
        ],
        correct: 0
    },
    {
        question: "Manakah contoh password yang kuat?",
        answers: [
            "123456",
            "password",
            "Naima123",
            "N4!ma#2026"
        ],
        correct: 3
    },
    {
        question: "Apa yang harus dilakukan jika menerima link mencurigakan?",
        answers: [
            "Langsung klik",
            "Jangan klik link tersebut",
            "Bagikan ke teman",
            "Masukkan password"
        ],
        correct: 1
    },
    {
        question: "Apa kepanjangan dari OTP?",
        answers: [
            "One Time Password",
            "Online Transfer Program",
            "Open Text Password",
            "One Technology Program"
        ],
        correct: 0
    },
    {
        question: "Mengapa password harus dirahasiakan?",
        answers: [
            "Agar mudah dibagikan",
            "Agar akun lebih terkenal",
            "Agar akun tidak mudah diakses orang lain",
            "Agar internet cepat"
        ],
        correct: 2
    },
    {
        question: "Apa fungsi antivirus?",
        answers: [
            "Membuat gambar",
            "Membantu mendeteksi dan menangani malware",
            "Mempercepat keyboard",
            "Menghapus internet"
        ],
        correct: 1
    },
    {
        question: "Apa fungsi autentikasi dua faktor (2FA)?",
        answers: [
            "Menambah keamanan akun",
            "Menghapus akun",
            "Mengganti nama akun",
            "Mematikan komputer"
        ],
        correct: 0
    },
    {
        question: "Informasi apa yang tidak boleh dibagikan sembarangan?",
        answers: [
            "Hobi",
            "Warna favorit",
            "Makanan kesukaan",
            "Password dan kode OTP"
        ],
        correct: 3
    },
    {
        question: "Apa yang harus dilakukan jika akun diretas?",
        answers: [
            "Membiarkannya",
            "Mengamankan akun dan mengganti password",
            "Membagikan password",
            "Mengabaikan pemberitahuan"
        ],
        correct: 1
    },
    {
        question: "Apa tujuan utama Cyber Security?",
        answers: [
            "Menghias komputer",
            "Membuat game",
            "Melindungi sistem dan data digital",
            "Mempercepat layar"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");
}

function showInstructions() {
    showScreen("instructions");
}

function startGame() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("score").textContent = score;

    showScreen("quiz");
    showQuestion();
}

function showQuestion() {
    answered = false;

    const item = questions[currentQuestion];

    document.getElementById("number").textContent =
        `Soal ${currentQuestion + 1}/10`;

    document.getElementById("question").textContent =
        item.question;

    document.getElementById("progress-bar").style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    document.getElementById("feedback").textContent = "";

    const nextBtn = document.getElementById("next-btn");
    nextBtn.disabled = true;
    nextBtn.textContent = "SELANJUTNYA";

    const answerBox = document.getElementById("answers");
    answerBox.innerHTML = "";

    item.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer-btn";

        button.onclick = function() {
            checkAnswer(index, button);
        };

        answerBox.appendChild(button);
    });
}

function checkAnswer(selected, button) {
    if (answered) return;

    answered = true;

    const item = questions[currentQuestion];

    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(btn => {
        btn.disabled = true;
    });

    if (selected === item.correct) {
        score += 10;

        document.getElementById("score").textContent = score;

        button.classList.add("correct");

        document.getElementById("feedback").textContent =
            "Benar! Kamu hebat! +10 poin";
    } else {
        button.classList.add("wrong");

        buttons[item.correct].classList.add("correct");

        document.getElementById("feedback").textContent =
            "Jawaban kurang tepat. Pelajari lagi, ya!";
    }

    document.getElementById("next-btn").disabled = false;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    showScreen("result");

    document.getElementById("final-score").textContent = score;

    let message = "";

    if (score >= 80) {
        message = "Luar biasa! Kamu adalah Cyber Security Hero!";
    } else if (score >= 50) {
        message = "Bagus! Terus tingkatkan pengetahuanmu!";
    } else {
        message = "Tetap semangat! Ayo belajar dan coba kembali!";
    }

    document.getElementById("message").textContent = message;
}

function restartGame() {
    startGame();
}