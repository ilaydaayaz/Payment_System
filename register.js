const form = document.getElementById('registerForm');
const message = document.getElementById('registerMessage');

const PAYTHOR_API_BASE_URL = 'https://api.paythor.com';
const PROGRAM_ID = 1;

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  message.textContent = '';

  const user = {
    firstname: document.getElementById('firstName').value.trim(),
    lastname: document.getElementById('lastName').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    email: document.getElementById('email').value.trim(),
    password: document.getElementById('password').value.trim()
  };

  const merchant = {
    program_id: PROGRAM_ID,
    name: document.getElementById('merchantName').value.trim(),
    company: document.getElementById('merchantCompany').value.trim(),
    email: document.getElementById('merchantEmail').value.trim(),
    phone: document.getElementById('merchantPhone').value.trim(),
    web: document.getElementById('merchantWeb').value.trim(),
    country: document.getElementById('merchantCountry').value.trim(),
    lang: "en_US"
  };

  const body = JSON.stringify({ user, merchant });

  try {
    const res = await fetch(`${PAYTHOR_API_BASE_URL}/auth/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body
    });

    const result = await res.json();

    if (res.ok) {
      message.style.color = 'green';
      message.textContent = "Account created successfully. Redirecting to login...";
      setTimeout(() => {
        window.location.href = "login.html";
      }, 1500);
    } else {
      let err = result.message || "Registration failed.";
      if (result.details) err += " " + result.details.join(", ");
      message.style.color = 'red';
      message.textContent = err;
    }
  } catch (error) {
    message.style.color = 'red';
    message.textContent = "Network error.";
  }
});
