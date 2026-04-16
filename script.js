let currentUser = null;
let currentQuiz = null;
let currentQuizType = null;
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

// Utility to switch pages
function showPage(page) {
  document.getElementById('main-content').innerHTML = page;
}

// Signup Page
function showSignup() {
  showPage(`
    <div class="container">
      <div class="auth-container">
        <h2>Create Account</h2>
        <div class="form-group">
          <label>Full Name</label>
          <input type="text" id="fullName" placeholder="Enter your name" />
        </div>
        <div class="form-group">
          <label>Email</label>
          <input type="email" id="email" placeholder="Enter email" />
        </div>
        <div class="form-group">
          <label>Password</label>
          <input type="password" id="password" placeholder="Create password" />
        </div>
        <button class="btn btn-primary" onclick="handleSignup()">Sign Up</button>
        <p style="text-align:center; margin-top:15px;">
          Already have an account? <a href="#" onclick="showLogin()">Login</a>
        </p>
      </div>
    </div>
  `);
}

// Login Page
function showLogin() {
  showPage(`
    <div class="container">
      <div class="auth-container">
        <h2>Welcome Back</h2>
        <div class="form-group">
          <label>Email</label>
          <input type="email" id="loginEmail" placeholder="Enter email" />
        </div>
        <div class="form-group">
          <label>Password</label>
          <input type="password" id="loginPassword" placeholder="Enter password" />
        </div>
        <button class="btn btn-primary" onclick="handleLogin()">Login</button>
        <p style="text-align:center; margin-top:15px;">
          Don't have an account? <a href="#" onclick="showSignup()">Sign Up</a>
        </p>
      </div>
    </div>
  `);
}

// Handle Signup
function handleSignup() {
  const name = document.getElementById('fullName').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  if (!name || !email || !password) {
    Swal.fire('Error', 'All fields are required!', 'error');
    return;
  }

  const users = JSON.parse(localStorage.getItem('users')) || [];
  if (users.find(u => u.email === email)) {
    Swal.fire('Error', 'User already exists!', 'error');
    return;
  }

  users.push({ fullName: name, email, password });
  localStorage.setItem('users', JSON.stringify(users));

  Swal.fire({
    title: 'Success!',
    text: 'Account created successfully',
    icon: 'success',
    timer: 2000
  }).then(() => showLogin());
}

// Handle Login
function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value.trim();

  const users = JSON.parse(localStorage.getItem('users')) || [];
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    showDashboard();
  } else {
    Swal.fire('Error', 'Invalid email or password!', 'error');
  }
}

// Dashboard
function showDashboard() {
  const user = JSON.parse(localStorage.getItem('currentUser'));
  if (!user) return showLogin();

  currentUser = user;

  showPage(`
    <div class="container dashboard">
      <h2>Welcome, ${user.fullName} 👋</h2>
      <p style="margin: 10px 0 30px; font-size: 1.2rem;">Choose a quiz to test your skills</p>

      <div class="quiz-grid">
        <div class="quiz-card">
          <h3>HTML Quiz</h3>
          <p>Test your HTML fundamentals</p>
          <button onclick="startQuiz('html')">Start Quiz</button>
        </div>
        <div class="quiz-card">
          <h3>CSS Quiz</h3>
          <p>Master Cascading Style Sheets</p>
          <button onclick="startQuiz('css')">Start Quiz</button>
        </div>
        <div class="quiz-card">
          <h3>JavaScript Quiz</h3>
          <p>Challenge your JS knowledge</p>
          <button onclick="startQuiz('javascript')">Start Quiz</button>
        </div>
      </div>

      <div style="margin-top: 40px;">
        <button class="btn btn-secondary" onclick="logout()" style="width:auto; padding:12px 30px;">
          Logout
        </button>
      </div>
    </div>
  `);
}

// Start Quiz
function startQuiz(type) {
  currentQuizType = type;
  currentQuiz = quizzes[type];
  currentQuestionIndex = 0;
  score = 0;

  showQuestion();
}

function showQuestion() {
  if (currentQuestionIndex >= currentQuiz.questions.length) {
    showResult();
    return;
  }

  const q = currentQuiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / currentQuiz.questions.length) * 100;

  let optionsHTML = '';
  q.options.forEach((opt, index) => {
    optionsHTML += `
      <div class="option" onclick="selectAnswer(${index}, this)">
        ${opt}
      </div>
    `;
  });

  showPage(`
    <div class="container">
      <div class="quiz-container">
        <div class="progress-bar" style="width: ${progress}%"></div>
        
        <div class="question-number">
          Question ${currentQuestionIndex + 1} of ${currentQuiz.questions.length}
        </div>
        
        <div class="question-text">${q.q}</div>
        
        <div class="options">${optionsHTML}</div>

        <div class="quiz-footer">
          <button class="btn btn-primary" onclick="nextQuestion()" id="nextBtn" disabled>Next Question</button>
        </div>
      </div>
    </div>
  `);
}

function selectAnswer(index, element) {
  selectedAnswer = index;

  // Remove selected from all options
  document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
  element.classList.add('selected');

  document.getElementById('nextBtn').disabled = false;
}

function nextQuestion() {
  const q = currentQuiz.questions[currentQuestionIndex];
  if (selectedAnswer === q.ans) {
    score++;
  }

  currentQuestionIndex++;
  selectedAnswer = null;
  showQuestion();
}

function showResult() {
  const percentage = Math.round((score / currentQuiz.questions.length) * 100);

  Swal.fire({
    title: 'Quiz Completed! 🎉',
    html: `
      <b>${currentQuiz.title}</b><br><br>
      Total Questions: ${currentQuiz.questions.length}<br>
      Correct Answers: ${score}<br>
      Score: <b>${percentage}%</b>
    `,
    icon: percentage >= 70 ? 'success' : percentage >= 50 ? 'info' : 'warning',
    confirmButtonText: 'Back to Dashboard',
    showCancelButton: true,
    cancelButtonText: 'Restart Quiz'
  }).then((result) => {
    if (result.isConfirmed) {
      showDashboard();
    } else {
      startQuiz(currentQuizType);
    }
  });
}

function logout() {
  localStorage.removeItem('currentUser');
  currentUser = null;
  showLogin();
}

// Initialize App
function init() {
  const savedUser = localStorage.getItem('currentUser');
  if (savedUser) {
    currentUser = JSON.parse(savedUser);
    showDashboard();
  } else {
    showLogin();
  }
}

window.onload = init;