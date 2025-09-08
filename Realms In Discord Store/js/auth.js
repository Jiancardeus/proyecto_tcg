document.addEventListener('DOMContentLoaded', () => {

    const loginView = document.getElementById('login-view');
    const registerView = document.getElementById('register-view');

    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    const showRegisterLink = document.getElementById('show-register');
    const showLoginLink = document.getElementById('show-login');
    
    const formMessages = document.getElementById('form-messages');

    showRegisterLink.addEventListener('click', (event) => {
        event.preventDefault(); 
        loginView.classList.add('hidden');
        registerView.classList.remove('hidden');
    });

    showLoginLink.addEventListener('click', (event) => {
        event.preventDefault();
        registerView.classList.add('hidden');
        loginView.classList.remove('hidden');
    });

    registerForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const username = document.getElementById('register-username').value.trim();
        const password = document.getElementById('register-password').value.trim();
        const email = document.getElementById('register-email').value.trim();
        const birthdate = document.getElementById('register-birthdate').value;

        if (!username || !password || !email || !birthdate) {
            showMessage('Por favor, completa todos los campos.', 'red');
            return;
        }

        const age = new Date().getFullYear() - new Date(birthdate).getFullYear();
        if (age < 18) {
            showMessage('Debes ser mayor de 18 años para registrarte.', 'red');
            return;
        }

        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        if (users.find(user => user.username === username)) {
            showMessage('El nombre de usuario ya está en uso.', 'red');
            return;
        }
        // para gente del duoc se suponia que dariamos descuentos, aun no.

        // const hasDuocDiscount = email.endsWith('@duoc.cl') || email.endsWith('@duocuc.cl');

        const newUser = {
            username,
            password,
            email,
            fragments : 0,
         };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        showMessage('¡Registro exitoso! Ahora puedes iniciar sesión.', 'green');
        
        registerForm.reset();
        setTimeout(() => {
            registerView.classList.add('hidden');
            loginView.classList.remove('hidden');
        }, 2000); 
        
        console.log("se cargo correctamente mi script ");
        console.log(localStorage);
    });

    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const username = document.getElementById('login-username').value.trim();
        const password = document.getElementById('login-password').value.trim();

        if (!username || !password) {
            showMessage('Por favor, ingresa usuario y contraseña.', 'red');
            return;
        }

        const users = JSON.parse(localStorage.getItem('users')) || [];
        const foundUser = users.find(user => user.username === username && user.password === password);

        if (foundUser) {
            localStorage.setItem('usuarioActivo', username);
            window.location.href = 'tienda.html';
        } else {
            showMessage('Usuario o contraseña incorrectos.', 'red');
        }
        
    });

    function showMessage(message, color) {
        formMessages.textContent = message;
        formMessages.style.color = color;
    }
});