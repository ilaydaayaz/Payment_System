const form = document.getElementById('paymentForm');
const resultDiv = document.getElementById('result');
const linkBox = document.getElementById('paymentLink');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const token = localStorage.getItem('paythorAccessToken');
  if (!token) return alert('Please log in again.');

  const body = {
    payment: {
      amount: document.getElementById('amount').value,
      currency: document.getElementById('currency').value,
      buyer_fee: "0",
      method: document.getElementById('method').value,
      merchant_reference: document.getElementById('reference').value
    },
    payer: {
      first_name: document.getElementById('firstName').value,
      last_name: document.getElementById('lastName').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      address: {
        line_1: document.getElementById('address').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        postal_code: document.getElementById('postalCode').value,
        country: document.getElementById('country').value
      },
      ip: "127.0.0.1"
    },
    order: {
      cart: [{
        id: "PRD-" + Date.now(),
        name: document.getElementById('product').value,
        type: "product",
        price: document.getElementById('amount').value,
        quantity: 1
      }],
      shipping: {
        first_name: document.getElementById('firstName').value,
        last_name: document.getElementById('lastName').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        address: {
          line_1: document.getElementById('address').value,
          city: document.getElementById('city').value,
          state: document.getElementById('state').value,
          postal_code: document.getElementById('postalCode').value,
          country: document.getElementById('country').value
        }
      },
      invoice: {
        id: "INV-" + Date.now(),
        first_name: document.getElementById('firstName').value,
        last_name: document.getElementById('lastName').value,
        price: document.getElementById('amount').value,
        quantity: 1
      }
    }
  };

  try {
    const response = await fetch('https://api.paythor.com/payment/create', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });

    const result = await response.json();

    if (response.ok && result.status === "success") {
      linkBox.value = result.data.payment_link;
      resultDiv.style.display = 'block';
      form.style.display = 'none';
    } else {
      alert(result.message || 'Payment creation failed.');
    }
  } catch (err) {
    alert('An error occurred. Please try again.');
  }
});

function copyLink() {
  linkBox.select();
  document.execCommand('copy');
  alert('Payment link copied!');
}

function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
