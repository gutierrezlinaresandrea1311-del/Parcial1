document.addEventListener('DOMContentLoaded', (event) => {
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const usuario = document.getElementById('usuario').value;
        const clave = document.getElementById('clave').value;

        console.log("Credenciales ingresadas:");
        console.log("Usuario: " + usuario);
        console.log("Clave: " + clave);
        
    });
});