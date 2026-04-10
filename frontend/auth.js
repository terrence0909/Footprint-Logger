const API = 'http://localhost:5000/api/auth';
let isLogin = true;

document.getElementById('toggle').onclick = (e) => {
  isLogin = !isLogin;
  document.getElementById('auth-title').innerText = isLogin ? 'Login' : 'Register';
  e.target.innerText = isLogin ? 'Register instead' : 'Login instead';
};

document.getElementById('auth-form').onsubmit = async (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const path = isLogin ? '/login' : '/register';
  
  try {
    const res = await fetch(API + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, username: email.split('@')[0] })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.msg);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    window.location.href = 'dashboard.html';
  } catch (err) {
    const errDiv = document.getElementById('error');
    errDiv.innerText = err.message;
    errDiv.style.display = 'block';
  }
};