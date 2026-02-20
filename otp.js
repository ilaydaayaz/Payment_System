const PAYTHOR_API_BASE_URL = 'https://api.paythor.com';

const otpForm = document.getElementById('otpForm');
const otpCodeInput = document.getElementById('otpCode');
const otpMessage = document.getElementById('otpMessage');

otpForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const otp = otpCodeInput.value.trim();
  const email = localStorage.getItem('paythorUserEmail');
  const token = localStorage.getItem('paythorInitialTokenString');

  if (!otp || !email || !token) {
    otpMessage.textContent = 'Eksik bilgi. Lütfen tekrar giriş yapın.';
    otpMessage.style.color = 'red';
    return;
  }

  const rawBody = JSON.stringify({
    target: email,
    otp: otp
  });

  try {
    const response = await fetch(`${PAYTHOR_API_BASE_URL}/otp/verify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: rawBody
    });

    const result = await response.json();

    if (response.ok && result.status === 'success') {
      localStorage.setItem('paythorAccessToken', token);
      localStorage.removeItem('paythorInitialTokenString');
      localStorage.removeItem('paythorUserEmail');
      window.location.href = 'payment.html';
    } else {
      otpMessage.textContent = result.message || 'OTP doğrulama başarısız.';
      otpMessage.style.color = 'red';
    }
  } catch (error) {
    otpMessage.textContent = 'Ağ hatası. Lütfen tekrar deneyin.';
    otpMessage.style.color = 'red';
  }
});