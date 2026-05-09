const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

const registerForm = document.querySelector('.register form');
const loginForm = document.querySelector('.login form');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
});

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
});

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = registerForm.querySelector('input[type="text"]').value;
    const email = registerForm.querySelector('input[type="email"]').value;
    const password = registerForm.querySelector('input.pass').value;

    fetch('http://localhost:3000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
    })
        .then(async response => {

            const data = await response.json();
            if (!response.ok) {

                alert(data.message);
                return;
            }
            return data;
        })
        .then(data => {
            if (data) {
                alert(data.message);
                if (data.success) {
                    container.classList.remove('active');
                }
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Make sure the server is running (node server.js)');
        });
});


loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginForm.querySelector('input[type="email"]').value;
    const password = loginForm.querySelector('input.pass').value;

    fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    })
        .then(async res => {
            const data = await res.json();
            if (!res.ok) {
                alert(data.message);
                return;
            }
            return data;
        })
        .then(data => {
            if (data && data.success) {

                alert(data.message);


                localStorage.setItem('userName', data.user.username);
                localStorage.setItem('userEmail', data.user.email);


                window.location.href = "index.html";
            }
        })
        .catch(error => alert('An error occurred while connecting to the server'));
})