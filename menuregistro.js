document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registroForm');
    
    const regex = {
        nombresApellidos: /^[a-zA-Z\s]+$/,
        email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        telefono: /^\d{7,10}$/
    };

    function validateAge(birthday) {
        const today = new Date();
        const birthDate = new Date(birthday);
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age >= 18;
    }

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const nombres = document.getElementById('nombres').value.trim();
        const apellidos = document.getElementById('apellidos').value.trim();
        const email = document.getElementById('email').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const estrato = document.getElementById('estrato').value;
        const fechaNacimiento = document.getElementById('fechaNacimiento').value;
        const grupoSanguineo = document.getElementById('grupoSanguineo').value;
        const genero = document.querySelector('input[name="genero"]:checked');
        const actividades = Array.from(document.querySelectorAll('input[name="actividades"]:checked'))
                                 .map(checkbox => checkbox.value);

        if (!regex.nombresApellidos.test(nombres)) {
            alert('Por favor, ingrese nombres válidos (solo letras y espacios).');
            return;
        }

        if (!regex.nombresApellidos.test(apellidos)) {
            alert('Por favor, ingrese apellidos válidos (solo letras y espacios).');
            return;
        }
        
        if (!regex.email.test(email)) {
            alert('Por favor, ingrese un formato de email válido.');
            return;
        }
        
        if (!regex.telefono.test(telefono)) {
            alert('Por favor, ingrese un número de teléfono válido (7 a 10 dígitos).');
            return;
        }

        if (fechaNacimiento === '') {
            alert('Por favor, ingrese su fecha de nacimiento.');
            return;
        }
        
        if (!validateAge(fechaNacimiento)) {
            alert('Debe ser mayor de 18 años para registrarse.');
            return;
        }

        if (grupoSanguineo === '') {
            alert('Por favor, seleccione su grupo sanguíneo.');
            return;
        }

        if (!genero) {
            alert('Por favor, seleccione su género.');
            return;
        }
        
        const userInfo = `
            Nombres: ${nombres}
            Apellidos: ${apellidos}
            Email: ${email}
            Teléfono: ${telefono}
            Estrato: ${estrato}
            Fecha de Nacimiento: ${fechaNacimiento}
            Grupo Sanguíneo: ${grupoSanguineo}
            Género: ${genero.value}
            Actividades Favoritas: ${actividades.length > 0 ? actividades.join(', ') : 'Ninguna'}
        `;

        alert('Registro exitoso!\n\nDatos ingresados:\n' + userInfo);
        form.reset(); 
    });
});