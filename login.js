const form = document.getElementById('loginForm');
const message = document.getElementById('loginMessage');

const PAYTHOR_API_BASE_URL = 'https://api.paythor.com';
const PROGRAM_ID = 1;
const APP_ID = 102;

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  message.textContent = '';

  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value.trim();

  const body = JSON.stringify({
    auth_query: {
      auth_method: "email_password_panel",
      email,
      password,
      program_id: PROGRAM_ID,
      app_id: APP_ID,
      store_url: ""
    }
  });

  try {
    const res = await fetch(`${PAYTHOR_API_BASE_URL}/auth/signin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body
    });

    const result = await res.json();

    if (res.ok && result.data && result.data.token_string) {
      localStorage.setItem('paythorInitialTokenString', result.data.token_string);
      localStorage.setItem('paythorUserEmail', email);

      message.style.color = 'green';
      message.textContent = "Signed in. Redirecting to OTP verification...";
      setTimeout(() => {
        window.location.href = "otp.html";
      }, 1500);
    } else {
      let err = result.message || "Sign in failed.";
      if (result.details) err += " " + result.details.join(", ");
      message.style.color = 'red';
      message.textContent = err;
    }
  } catch (error) {
    message.style.color = 'red';
    message.textContent = "Network error.";
  }
});
