document.getElementById("Boton").addEventListener('click', function() {
    window.location.href = 'index_register.html'; 
});

document.querySelector('.form-wrapper').addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('inputGmail_log').value.trim();
    const password = document.getElementById('inputpass_log').value.trim();

    if (!email) {
        alert('Por favor, ingresa tu correo electrónico.');
        document.getElementById('inputGmail_log').focus();
        return;
    }

    if (!password) {
        alert('Por favor, ingresa tu contraseña.');
        document.getElementById('inputpass_log').focus();
        return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        window.location.href = 'index_home.html';
    } else {
        alert('Correo o contraseña incorrectos.');
    }
});

// Botón para ir a registro
document.getElementById("Boton").addEventListener('click', function() {
    window.location.href = 'index_register.html'; 
});