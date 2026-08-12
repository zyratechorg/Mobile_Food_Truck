// auth.js - Authentication forms validation & mock login

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  // Password visibility toggle logic
  const toggleBtns = document.querySelectorAll('.toggle-password-btn');
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const targetInput = document.getElementById(targetId);
      if (targetInput) {
        if (targetInput.type === 'password') {
          targetInput.type = 'text';
          btn.classList.remove('fa-eye');
          btn.classList.add('fa-eye-slash');
        } else {
          targetInput.type = 'password';
          btn.classList.remove('fa-eye-slash');
          btn.classList.add('fa-eye');
        }
      }
    });
  });

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // Mock login - redirect to menu.html instead of overview.html (which is deleted)
      window.location.href = 'menu.html';
    });
  }

  if (registerForm) {
    const termsCheck = document.getElementById('terms');

    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // Browser validation will handle required inputs
      if (termsCheck.checked) {
        window.location.href = 'menu.html';
      }
    });
  }
});

