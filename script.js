const quizData = [
  {
    question: "1. What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Hyperlinks and Text Markup Language",
      "Home Tool Markup Language",
      "None of these",
    ],
    answer: 0,
  },
  {
    question:
      "2. Which HTML attribute is used to specify the URL of the page the link goes to?",
    options: ["href", "src", "alt", "title"],
    answer: 0,
  },
  {
    question:
      "3. Which one is used to provide an advisory title for an element?",
    options: ["title", "alt", "tooltip", "desc"],
    answer: 0,
  },
  {
    question:
      "4. Which HTML attribute is used to specify the URL of the page the link goes to?",
    options: ["href", "src", "alt", "title"],
    answer: 0,
  },
  {
    question: "5. What is the correct HTML element for creating a paragraph?",
    options: ["p", "para", "paragraph", "text"],
    answer: 0,
  },

  {
    question: "6. What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Creative Style Sheets",
      "Colorful Style Sheets",
      "Computer Style Sheets",
    ],
    answer: 0,
  },
  {
    question:
      "7. Which property is used to change the background color in CSS?",
    options: ["color", "bgcolor", "background-color", "background"],
    answer: 2,
  },
  {
    question: "8. How do you select an element with id 'demo' in CSS?",
    options: ["#demo", ".demo", "demo", "id.demo"],
    answer: 0,
  },
  {
    question: "9. Which CSS property controls the text size?",
    options: ["font-size", "text-size", "size", "font-style"],
    answer: 0,
  },
  {
    question: "10. Which of the following is correct CSS syntax?",
    options: [
      "body:color:black;",
      "body {color: black;}",
      "{body;color:black;}",
      "body = color:black;",
    ],
    answer: 1,
  },

  {
    question: "11. Which event occurs when the user clicks on an HTML element?",
    options: ["onclick", "onchange", "onmouseover", "onmouseclick"],
    answer: 0,
  },
  {
    question: "12. How do you write 'Hello World' in an alert box?",
    options: [
      "alertBox('Hello World');",
      "msg('Hello World');",
      "alert('Hello World');",
      "msgBox('Hello World');",
    ],
    answer: 2,
  },
  {
    question: "13. Which operator is used to assign a value to a variable?",
    options: ["=", "==", "===", ":"],
    answer: 0,
  },
  {
    question:
      "14. Which method is used to convert JSON data to a JavaScript object?",
    options: [
      "JSON.parse()",
      "JSON.stringify()",
      "JSON.fromObject()",
      "JSON.toObject()",
    ],
    answer: 0,
  },
  {
    question: "15. How can you detect the browser type of a client?",
    options: [
      "navigator.appName",
      "browser.name",
      "client.browser",
      "window.browser",
    ],
    answer: 0,
  },
   {
    question: "16. What is React?",
    options: [
      "A JavaScript library for building UI",
      "A database",
      "A programming language",
      "A CSS framework"
    ],
    answer: 0
  },
  {
    question: "17. Who developed React?",
    options: [
      "Google",
      "Microsoft",
      "Facebook",
      "Twitter"
    ],
    answer: 2
  },
  {
    question: "18. What is JSX?",
    options: [
      "Java Syntax Extension",
      "JavaScript XML",
      "JSON XML",
      "JavaScript Extra"
    ],
    answer: 1
  },
  {
    question: "19. Which hook is used to manage state in React?",
    options: [
      "useFetch",
      "useState",
      "useData",
      "useStore"
    ],
    answer: 1
  },
  {
    question: "20. Which hook runs side effects in React?",
    options: [
      "useEffect",
      "useState",
      "useRef",
      "useMemo"
    ],
    answer: 0
  },
  {
    question: "21. React components must return?",
    options: [
      "HTML",
      "JSX",
      "CSS",
      "JSON"
    ],
    answer: 1
  },
  {
    question: "22. What is a React component?",
    options: [
      "Reusable UI block",
      "Database table",
      "CSS file",
      "API request"
    ],
    answer: 0
  },
  {
    question: "23. Which command creates a React app?",
    options: [
      "npm start react",
      "create-react-app",
      "npm create react",
      "react new app"
    ],
    answer: 1
  },
  {
    question: "24. Props in React are?",
    options: [
      "Mutable data",
      "Read-only data passed to components",
      "Database values",
      "Hooks"
    ],
    answer: 1
  },
  {
    question: "25. Which hook gives access to DOM element?",
    options: [
      "useDOM",
      "useRef",
      "useElement",
      "useNode"
    ],
    answer: 1
  }
];

let time = 20 * 60;
let timerInterval;

let currentQuestion = 0;
let score = 0;
let userAnswers = new Array(quizData.length).fill(null);

const timerElement = document.getElementById("timer");
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const prevButton = document.getElementById("prev-btn");
const nextButton = document.getElementById("next-btn");
const submitButton = document.getElementById("submit-btn");

function startTimer() {
  timerInterval = setInterval(() => {
    time--;
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    timerElement.innerText = `Time: ${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    if (time === 0) {
      clearInterval(timerInterval);
      submitQuiz();
    }
  }, 1000);
}

function loadQuestion() {
  const question = quizData[currentQuestion];
  questionElement.innerText = question.question;
  optionsElement.innerHTML = "";
  question.options.forEach((option, index) => {
    const optionElement = document.createElement("div");
    optionElement.classList.add("option");
    const isChecked = userAnswers[currentQuestion] === index ? "checked" : "";
    optionElement.innerHTML = `
            <input type="radio" id="option-${index}" name="option" value="${index}" ${isChecked}>
            <label for="option-${index}">${option}</label>
        `;
    optionsElement.appendChild(optionElement);
  });

  prevButton.disabled = currentQuestion === 0;

  submitButton.style.display =
    currentQuestion === quizData.length - 1 ? "inline-block" : "none";
  nextButton.style.display =
    currentQuestion === quizData.length - 1 ? "none" : "inline-block";
}

function checkAnswer() {
  const selectedOption = document.querySelector('input[name="option"]:checked');
  if (selectedOption) {
    userAnswers[currentQuestion] = parseInt(selectedOption.value);
  }
}

prevButton.addEventListener("click", () => {
  checkAnswer();
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion();
  }
});

nextButton.addEventListener("click", () => {
  checkAnswer();
  if (currentQuestion < quizData.length - 1) {
    currentQuestion++;
    loadQuestion();
  }
});

submitButton.addEventListener("click", submitQuiz);

function submitQuiz() {
  checkAnswer();
  clearInterval(timerInterval);

  let score = 0;
  let attempted = 0;

  userAnswers.forEach((answer, index) => {
    if (answer !== null) {
      attempted++;

      if (answer === quizData[index].answer) {
        score++;
      }
    }
  });

  localStorage.setItem("score", score);
  localStorage.setItem("total", quizData.length);
  localStorage.setItem("attempted", attempted);
  localStorage.setItem("unattempted", quizData.length - attempted);

  window.location.href = "result.html";
}

startTimer();
loadQuestion();
