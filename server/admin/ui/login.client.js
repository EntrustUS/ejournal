const form = document.getElementById('login');
const error = document.getElementById('error');
const button = document.getElementById('submit');
const reveal = document.getElementById('reveal');
const { username, password } = form.elements;

function showPassword(visible) {
  password.type = visible ? 'text' : 'password';
  reveal.setAttribute('aria-pressed', String(visible));
  reveal.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
}

function busy(value) {
  button.disabled = value;
  button.firstElementChild.textContent = value ? 'Signing in…' : 'Sign in';
}

reveal.addEventListener('click', () => showPassword(password.type === 'password'));

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  busy(true);
  showPassword(false);
  error.textContent = '';
  try {
    const response = await fetch('/admin/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: username.value, password: password.value }),
    });
    if (response.ok) return location.replace('/admin/dashboard');
    error.textContent = (await response.json()).error;
    password.value = '';
    password.focus();
  } catch {
    error.textContent = 'Could not reach the server. Please try again.';
  }
  busy(false);
});
