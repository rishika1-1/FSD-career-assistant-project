// --- 1. SIDEBAR TOGGLE & TAB NAVIGATION ---
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebar-toggle');
const navButtons = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.tab-view');
const pageTitle = document.getElementById('page-title');

const titles = {
  home: 'Home',
  resume: 'Resume Scan',
  roadmap: 'Roadmap',
  mock: 'Mock',
  settings: 'Settings'
};

function openTab(targetId) {
  navButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.target === targetId);
  });
  sections.forEach((sec) => {
    sec.classList.toggle('active', sec.id === targetId);
  });
  pageTitle.textContent = titles[targetId] || 'Home';
}

// Clicking the icon beside NextStep AI toggles the sidebar menu
sidebarToggle.addEventListener('click', () => {
  const isCollapsed = sidebar.classList.toggle('is-collapsed');
  sidebarToggle.setAttribute('aria-expanded', String(!isCollapsed));
});

navButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    openTab(btn.dataset.target);
  });
});

// --- 2. RESUME SCAN ---
const resumeForm = document.getElementById('resume-form');
const resumeOutput = document.getElementById('resume-output');
const analyzeBtn = document.getElementById('analyze-btn');

async function analyzeResumeAPI(file, jobDescription) {
  // TODO (Django Phase): Replace with FormData + fetch('/api/analyze-resume/')
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        score: 82,
        missingKeywords: ['System Design', 'CI/CD', 'Unit Testing', 'REST APIs'],
        suggestions: [
          'Quantify impact with clear numbers in your top projects.',
          'Keep core skills and tools easy to scan near the top.',
          `Align keywords with your target role for ${file.name}.`
        ]
      });
    }, 800);
  });
}

resumeForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const file = document.getElementById('resume-file').files[0];
  const jobDesc = document.getElementById('job-desc').value;

  analyzeBtn.textContent = 'Scanning...';
  analyzeBtn.disabled = true;

  const data = await analyzeResumeAPI(file, jobDesc);

  document.getElementById('dash-ats-score').textContent = `${data.score} / 100`;
  resumeOutput.classList.remove('placeholder-copy');
  resumeOutput.innerHTML = `
    <h2 style="color: #1ed760; margin-bottom: 10px;">ATS Score: ${data.score}%</h2>
    <p><strong>Missing Keywords:</strong></p>
    <div style="margin-bottom: 12px;">
      ${data.missingKeywords.map((kw) => `<span class="tag">${kw}</span>`).join('')}
    </div>
    <p><strong>Suggestions:</strong></p>
    <ul style="margin-left: 18px; margin-top: 6px; line-height: 1.6;">
      ${data.suggestions.map((s) => `<li>${s}</li>`).join('')}
    </ul>
  `;

  analyzeBtn.textContent = 'Run Resume Scan';
  analyzeBtn.disabled = false;
});

// --- 3. ROADMAP ---
const roadmapForm = document.getElementById('roadmap-form');
const roadmapOutput = document.getElementById('roadmap-output');

async function generateRoadmapAPI(skills, target, weeks) {
  // TODO (Django Phase): Replace with fetch('/api/generate-roadmap/')
  return new Promise((resolve) => {
    setTimeout(() => {
      const w = Number(weeks);
      resolve([
        {
          phase: `Weeks 1-${Math.ceil(w / 3)}`,
          title: 'Core Foundations',
          tasks: [`Review ${skills}`, 'Practice core problem sets', 'Check role basics']
        },
        {
          phase: `Weeks ${Math.ceil(w / 3) + 1}-${Math.ceil((2 * w) / 3)}`,
          title: `${target} Projects`,
          tasks: ['Build 1 solid project', 'Document setup on GitHub', 'Test edge cases']
        },
        {
          phase: `Weeks ${Math.ceil((2 * w) / 3) + 1}-${w}`,
          title: 'Mocks & Applications',
          tasks: ['Run mock interviews', 'Refine resume keywords', 'Apply to target roles']
        }
      ]);
    }, 600);
  });
}

roadmapForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const skills = document.getElementById('current-skills').value;
  const target = document.getElementById('target-domain').value;
  const weeks = document.getElementById('prep-weeks').value;

  roadmapOutput.innerHTML = '<p class="muted-text">Building roadmap...</p>';
  const plan = await generateRoadmapAPI(skills, target, weeks);

  roadmapOutput.innerHTML = plan
    .map(
      (item) => `
      <div class="panel-card">
        <span class="pill-tag">${item.phase}</span>
        <h3 style="margin: 10px 0 8px;">${item.title}</h3>
        <ul style="margin-left: 18px; line-height: 1.6;">
          ${item.tasks.map((t) => `<li>${t}</li>`).join('')}
        </ul>
      </div>
    `
    )
    .join('');
});

// --- 4. MOCK INTERVIEW ---
const startBtn = document.getElementById('start-interview-btn');
const chatBox = document.getElementById('chat-box');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const sendChatBtn = document.getElementById('send-chat-btn');

let questionIndex = 0;
const mockQuestions = {
  'Software Development Engineer': [
    'Walk me through a bug you recently fixed and how you narrowed down the cause.',
    'When does a database index help, and when can too many indexes hurt?',
    'What is the difference between a process and a thread?'
  ],
  'Embedded & VLSI Engineer': [
    'What is the difference between blocking and non-blocking assignments in Verilog?',
    'Why should an Interrupt Service Routine (ISR) stay short?',
    'How do clock domain crossing issues happen in digital circuits?'
  ],
  'Data & AI Engineer': [
    'How do you handle an imbalanced dataset before training a model?',
    'When would you pick recall over precision?',
    'What problem does regularization solve in ML models?'
  ],
  'HR & Behavioral Round': [
    'Tell me about a time you solved a problem under a tight deadline.',
    'What technical skill have you practiced on your own recently?',
    'What kind of team environment helps you do your best work?'
  ]
};

function appendMessage(sender, text) {
  const div = document.createElement('div');
  div.className = `bubble ${sender}`;
  div.innerHTML = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

startBtn.addEventListener('click', () => {
  const role = document.getElementById('interview-role').value;
  questionIndex = 0;
  chatBox.innerHTML = '';
  chatInput.disabled = false;
  sendChatBtn.disabled = false;
  appendMessage('bot', `<strong>[${role}]</strong><br><br>Q1: ${mockQuestions[role][0]}`);
});

async function sendInterviewMessageAPI(role, userAnswer, qIdx) {
  // TODO (Django Phase): Replace with fetch('/api/mock-interview/')
  return new Promise((resolve) => {
    setTimeout(() => {
      const nextQ = mockQuestions[role][qIdx + 1];
      if (nextQ) {
        resolve(`<strong>Feedback:</strong> Clear answer—adding one concrete example will make it stronger.<br><br><strong>Q${qIdx + 2}:</strong> ${nextQ}`);
      } else {
        resolve('<strong>Mock Complete!</strong><br>Score: <strong>8.5 / 10</strong>. Good structure across your answers.');
      }
    }, 700);
  });
}

chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const role = document.getElementById('interview-role').value;
  const userText = chatInput.value.trim();
  if (!userText) return;

  appendMessage('user', userText);
  chatInput.value = '';
  chatInput.disabled = true;

  const reply = await sendInterviewMessageAPI(role, userText, questionIndex);
  appendMessage('bot', reply);

  questionIndex++;
  if (questionIndex < mockQuestions[role].length) {
    chatInput.disabled = false;
    chatInput.focus();
  }
});

// --- 5. LOGIN GATE, SETTINGS & SIGN OUT ---
const loginGate = document.getElementById('login-gate');
const gateLoginForm = document.getElementById('gate-login-form');
const demoLoginBtn = document.getElementById('demo-login-btn');
const gateError = document.getElementById('gate-error');
const topbarLogoutBtn = document.getElementById('topbar-logout-btn');

const loginForm = document.getElementById('login-settings-form');
const clearLoginBtn = document.getElementById('clear-login-btn');
const settingsStatus = document.getElementById('settings-status');
const studentLabel = document.getElementById('student-label');
const sessionStateText = document.getElementById('session-state-text');
const savedEmailText = document.getElementById('saved-email-text');
const displayNameInput = document.getElementById('display-name');
const targetTrackInput = document.getElementById('target-track');

const STORAGE_KEY = 'nextstep_user_session';

function syncAuthUI(session) {
  const isLoggedIn = Boolean(session && session.email);

  if (isLoggedIn) {
    loginGate.classList.add('is-hidden');
    studentLabel.textContent = session.name || session.email;
    sessionStateText.textContent = 'Signed in (local mock session)';
    savedEmailText.textContent = session.email;
    document.getElementById('login-email').value = session.email;
    if (session.name) displayNameInput.value = session.name;
    if (session.track) targetTrackInput.value = session.track;
    openTab('home');
  } else {
    loginGate.classList.remove('is-hidden');
    studentLabel.textContent = 'Guest Student';
    sessionStateText.textContent = 'Not signed in';
    savedEmailText.textContent = 'None';
  }
}

function saveSession(sessionData, message = '') {
  // Frontend mock session only; replace with real Django auth endpoint later
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessionData));
  syncAuthUI(sessionData);
  if (message && settingsStatus) {
    settingsStatus.textContent = message;
  }
}

function clearSession(message = '') {
  localStorage.removeItem(STORAGE_KEY);
  loginForm.reset();
  displayNameInput.value = '';
  targetTrackInput.value = '';
  syncAuthUI(null);
  if (message && settingsStatus) {
    settingsStatus.textContent = message;
  }
}

// Initialize auth and default Home tab on load
const initialSession = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
syncAuthUI(initialSession);

// Login gate form submission
gateLoginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('gate-email').value.trim();
  const password = document.getElementById('gate-password').value;
  const track = document.getElementById('gate-track').value.trim();

  if (!email || !password) {
    gateError.textContent = 'Please enter both email/roll ID and password.';
    return;
  }

  gateError.textContent = '';
  const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  saveSession({
    email,
    hasPassword: true,
    name: existing.name || '',
    track: track || existing.track || ''
  });
  document.getElementById('gate-password').value = '';
});

// Quick demo sign-in for frontend testing
demoLoginBtn.addEventListener('click', () => {
  gateError.textContent = '';
  saveSession({
    email: 'demo.student@college.edu',
    hasPassword: true,
    name: 'Demo Student',
    track: 'Firmware & Placement Prep'
  });
});

// Update credentials & profile inside Settings
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const name = displayNameInput.value.trim();
  const track = targetTrackInput.value.trim();

  saveSession(
    {
      email,
      hasPassword: Boolean(password) || true,
      name,
      track
    },
    'Updated credentials and profile settings.'
  );
  document.getElementById('login-password').value = '';
});

// Sign out from top bar
topbarLogoutBtn.addEventListener('click', () => {
  clearSession();
});

// Sign out / clear from Settings
clearLoginBtn.addEventListener('click', () => {
  clearSession('Signed out and cleared local session.');
});