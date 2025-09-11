//alertas y guardar datos de register
document.addEventListener('DOMContentLoaded', function() {
    // Obtener el formulario 
    const registerForm = document.querySelector('.form-wrapper');

    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // ibtengo los valores entregados del usaurio
            const email = document.getElementById('inputGmail').value.trim();
            const password = document.getElementById('inputpass').value.trim();
            
            // aqui se validan los campos vacios del codigo 
            if (!email) {
                alert('Por favor, ingresa tu correo electrónico.');
                document.getElementById('inputGmail').focus();
                return;
            }
            
            if (!password) {
                alert('Por favor, ingresa tu contraseña.');
                document.getElementById('inputpass').focus();
                return;
            }
            
            // Validar gmail (^ inicio de codigo) ([^\s@]+ no permite @ ni espacio, solo texto)
            // (@ indica que debe habe un @) (\. debe haber un punto) )($ indica que el codigo termina aqui)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Por favor, ingresa un correo electrónico válido.');
                document.getElementById('inputGmail').focus();
                return;
            }
            
            // Verificar si el usuario ya existe
            const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
            const userExists = existingUsers.some(user => user.email === email);
            const newUser = { email, password };
            if (userExists) {
                alert('Este correo ya esta en uso. Por favor, utiliza otro.');
                document.getElementById('inputGmail').focus();
                return;
            }
            

            // Guardar usuario en localStorage
            existingUsers.push(newUser);
            localStorage.setItem('users', JSON.stringify(existingUsers));

            alert('Registro exitoso. Ahora puedes iniciar sesión.');

            // Redirigir a la página de inicio de sesión
            window.location.href = 'index_login.html'

        });
    }
});