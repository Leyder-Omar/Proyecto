const hora = document.getElementById("hora-actual");
if (hora) {
    setInterval(() => {
        const ahora = new Date();
        hora.textContent = "Hora actual: " + ahora.toLocaleTimeString();
    }, 1000);
}

const form = document.getElementById("form-contacto");
if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const nombre = document.getElementById("nombre").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();

        if (!nombre || !email || !mensaje) {
            alert("Por favor completa todos los campos.");
            return;
        }
        alert("¡Mensaje enviado con éxito!");
        form.reset();
    });
}
