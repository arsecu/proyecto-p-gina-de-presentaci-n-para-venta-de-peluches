// ===============================
//  FUNCIONES PARA EL FORMULARIO
// ===============================

// Muestra u oculta el formulario de contacto
function toggleContacto() {
  const contacto = document.getElementById("contacto");
  contacto.classList.toggle("oculto");
}

// Control del envío del formulario
function enviarFormulario(e) {
  e.preventDefault();
  alert("¡Gracias por contactarnos! Tu mensaje ha sido enviado.");
}
