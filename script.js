const subjects = [
  {
    id: "CSC325",
    name: "Computer Organization",
    teacher: "Mubashir Ubaid Ullah",
    questions: [
      {
        q: "What is the smallest unit of data?",
        a: ["Bit", "Byte", "Word", "MB"],
        correct: 0,
      },
      {
        q: "Size of an AX register?",
        a: ["8-bit", "16-bit", "32-bit", "64-bit"],
        correct: 1,
      },
      {
        q: "Instruction to jump if zero?",
        a: ["JNZ", "JZ", "JMP", "CALL"],
        correct: 1,
      },
      {
        q: "Stack follows which order?",
        a: ["FIFO", "LIFO", "SJF", "Round Robin"],
        correct: 1,
      },
      {
        q: "Which bus carries the data?",
        a: ["Address Bus", "Control Bus", "Data Bus", "None"],
        correct: 2,
      },
    ],
  },
  {
    id: "CSC303",
    name: "Mobile App Dev",
    teacher: "Isha Nadeem",
    questions: [
      {
        q: "Core component for UI in Android?",
        a: ["Service", "Broadcast", "Activity", "Content Provider"],
        correct: 2,
      },
      {
        q: "Language for Flutter?",
        a: ["Swift", "Dart", "Kotlin", "Java"],
        correct: 1,
      },
      {
        q: "Which file stores App IDs in Android?",
        a: ["Strings.xml", "Colors.xml", "Manifest.xml", "Build.gradle"],
        correct: 2,
      },
      {
        q: "iOS layout engine?",
        a: ["XML", "Auto Layout", "Grid", "Flexbox"],
        correct: 1,
      },
      {
        q: "Purpose of an Intent?",
        a: ["Database", "Communication", "UI Styling", "API Call"],
        correct: 1,
      },
    ],
  },
  {
    id: "CSC323",
    name: "Operating Systems",
    teacher: "Sidra Tariq",
    questions: [
      {
        q: "What is a deadlock?",
        a: [
          "Faster processing",
          "Circular waiting",
          "Memory clean",
          "System crash",
        ],
        correct: 1,
      },
      {
        q: "Virtual memory uses?",
        a: ["RAM only", "Disk space", "Cache", "ROM"],
        correct: 1,
      },
      {
        q: "SJF stands for?",
        a: ["Shortest Job First", "Smallest Job Fast", "Side Job Full", "None"],
        correct: 0,
      },
      {
        q: "System call is used for?",
        a: ["UI update", "OS interface", "Math calculation", "Web browsing"],
        correct: 1,
      },
      {
        q: "Role of a Kernel?",
        a: [
          "App design",
          "Resource management",
          "Network security",
          "Graphics",
        ],
        correct: 1,
      },
    ],
  },
  {
    id: "CSC336",
    name: "Web Technologies",
    teacher: "Yasmeen",
    questions: [
      {
        q: "What does HTML stand for?",
        a: ["Hypertext Markup", "High Tech", "Home Text", "None"],
        correct: 0,
      },
      {
        q: "CSS property for spacing inside elements?",
        a: ["Margin", "Padding", "Border", "Gap"],
        correct: 1,
      },
      {
        q: "Modern JS package manager?",
        a: ["Pip", "Npm", "Composer", "Maven"],
        correct: 1,
      },
      {
        q: "What is a 'div' in HTML?",
        a: ["Divider/Container", "Heading", "List", "Link"],
        correct: 0,
      },
      {
        q: "Which tag is used for JavaScript?",
        a: ["<js>", "<script>", "<link>", "<style>"],
        correct: 1,
      },
    ],
  },
];

let student = { name: "", roll: "" };
let activeSub = null;
let qIdx = 0;
let score = 0;
let timer;

// Theme Toggle Logic
document.getElementById("themeToggle").addEventListener("click", () => {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-bs-theme") === "dark";
  html.setAttribute("data-bs-theme", isDark ? "light" : "dark");
  document.getElementById("themeIcon").innerText = isDark ? "🌙" : "☀️";
});

function showDashboard() {
  student.name = document.getElementById("studentName").value;
  student.roll = document.getElementById("rollNumber").value;
  if (!student.name || !student.roll) return alert("Fill all fields!");

  document.getElementById("loginSection").classList.add("d-none");
  document.getElementById("dashboardSection").classList.remove("d-none");
  document.getElementById("displayName").innerText = student.name;
  document.getElementById("displayRoll").innerText = student.roll;

  const grid = document.getElementById("courseGrid");
  subjects.forEach((s) => {
    grid.innerHTML += `
            <div class="col-md-4">
                <div class="glass-card course-card p-4 text-center" onclick="startQuiz('${s.id}')">
                    <h5 class="fw-bold mb-1 text-primary">${s.name}</h5>
                    <p class="small text-muted mb-0">Prof. ${s.teacher}</p>
                </div>
            </div>`;
  });
}

function startQuiz(id) {
  activeSub = subjects.find((s) => s.id === id);
  qIdx = 0;
  score = 0;
  document.getElementById("dashboardSection").classList.add("d-none");
  document.getElementById("quizSection").classList.remove("d-none");
  document.getElementById("activeSubjectName").innerText = activeSub.name;
  document.getElementById("activeInstructor").innerText =
    `Taught by ${activeSub.teacher}`;
  renderProgress();
  nextQuestion();
}

function renderProgress() {
  const bar = document.getElementById("segmentedProgressBar");
  bar.innerHTML = activeSub.questions
    .map((_, i) => `<div class="progress-segment" id="seg-${i}"></div>`)
    .join("");
}

function nextQuestion() {
  if (qIdx >= activeSub.questions.length) return endQuiz();
  let timeLeft = 15;
  document.getElementById("timerBox").innerText = timeLeft;
  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timerBox").innerText = timeLeft;
    if (timeLeft <= 0) select(-1);
  }, 1000);

  const q = activeSub.questions[qIdx];
  document.getElementById("questionText").innerText = q.q;
  document.getElementById(`seg-${qIdx}`).style.background =
    "var(--primary-color)";
  document.getElementById("optionsContainer").innerHTML = q.a
    .map(
      (opt, i) =>
        `<button class="option-btn" onclick="select(${i})">${opt}</button>`,
    )
    .join("");
}

function select(idx) {
  clearInterval(timer);
  const correct = activeSub.questions[qIdx].correct;
  const btns = document.querySelectorAll(".option-btn");
  const seg = document.getElementById(`seg-${qIdx}`);

  if (idx === correct) {
    score++;
    seg.style.background = "#198754";
  } else {
    seg.style.background = "#dc3545";
    if (idx !== -1) btns[idx].style.background = "#dc3545";
  }
  btns[correct].style.background = "#198754";
  btns[correct].style.color = "white";

  setTimeout(() => {
    qIdx++;
    nextQuestion();
  }, 1000);
}

function endQuiz() {
  document.getElementById("quizSection").classList.add("d-none");
  document.getElementById("resultSection").classList.remove("d-none");
  document.getElementById("finalScoreDisplay").innerText =
    `${score}/${activeSub.questions.length}`;
}

document.getElementById("downloadPdf").addEventListener("click", () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.text(`Official Result: ${activeSub.name}`, 20, 20);
  doc.text(`COMSATS University Islamabad, Vehari Campus`);
  doc.text(`Student: ${student.name}`, 20, 40);
  doc.text(`Score: ${score} / ${activeSub.questions.length}`, 20, 50);
  doc.save("Quiz-Result.pdf");
});
