const authTabs = document.querySelector('.auth-tabs');
const signupTab = document.getElementById('signupTab');
const signinTab = document.getElementById('signinTab');
const nameField = document.getElementById('nameField');
const title = document.getElementById('title');
const subtitle = document.getElementById('subtitle');
const submitBtn = document.getElementById('submitBtn');
const authForm = document.getElementById('authForm');
const statusMessage = document.getElementById('statusMessage');
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');
const eyeIcon = document.getElementById('eyeIcon');

let isSignInMode = false;

function showMessage(text, type) {
  statusMessage.textContent = text;
  statusMessage.className = `status-message ${type}`;
}

function clearMessage() {
  statusMessage.textContent = '';
  statusMessage.className = 'status-message';
}

// Switch to Sign Up Mode
signupTab.addEventListener('click', () => {
  isSignInMode = false;
  authTabs.classList.remove('signin-mode');
  signupTab.classList.add('active');
  signinTab.classList.remove('active');
  signupTab.setAttribute('aria-selected', 'true');
  signinTab.setAttribute('aria-selected', 'false');

  nameField.classList.remove('hidden');
  title.textContent = 'Create an account';
  subtitle.textContent = 'Enter your details below to get started';
  submitBtn.textContent = 'Create Account';
  passwordInput.setAttribute('autocomplete', 'new-password');
  clearMessage();
});

// Switch to Sign In Mode
signinTab.addEventListener('click', () => {
  isSignInMode = true;
  authTabs.classList.add('signin-mode');
  signinTab.classList.add('active');
  signupTab.classList.remove('active');
  signinTab.setAttribute('aria-selected', 'true');
  signupTab.setAttribute('aria-selected', 'false');

  nameField.classList.add('hidden');
  title.textContent = 'Welcome back';
  subtitle.textContent = 'Enter your credentials to access your account';
  submitBtn.textContent = 'Sign In';
  passwordInput.setAttribute('autocomplete', 'current-password');
  clearMessage();
});

// Toggle Password Visibility
togglePassword.addEventListener('click', () => {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';
  togglePassword.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');

  eyeIcon.innerHTML = isPassword
    ? `<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"></path>
       <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"></path>
       <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"></path>
       <line x1="2" x2="22" y1="2" y2="22"></line>`
    : `<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
       <circle cx="12" cy="12" r="3"></circle>`;
});

// Handle Form Submission
authForm.addEventListener('submit', (e) => {
  e.preventDefault();
  clearMessage();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = passwordInput.value;

  if (!isSignInMode && !name) {
    showMessage('Please enter your full name.', 'error');
    return;
  }

  if (!email || !email.includes('@')) {
    showMessage('Please enter a valid email address.', 'error');
    return;
  }

  if (!password) {
    showMessage('Please enter your password.', 'error');
    return;
  }

  if (isSignInMode) {
    // Preserved login check
    if (email === 'tso@gmail.com' && password === '123') {
      showMessage('Welcome back! Redirecting...', 'success');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 700);
    } else {
      showMessage('Invalid email or password. Please try again.', 'error');
    }
  } else {
    // Sign-up confirmation
    showMessage(`Account created for ${name}! Switching to Sign In...`, 'success');
    setTimeout(() => {
      signinTab.click();
    }, 1000);
  }
});