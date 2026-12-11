alert("!Les doy la Bienvenida a mi Pagina Web¡");

function bienvenida() {
  alert(
    "Recetas Caseras - Medialunas de Manteca\n" +
    "Sitio dedicado a compartir como hacer Medialunas paso a paso, fáciles y ricas para hacer en casa.\n\n" +
    "Webmaster: Samuel Ulises Falcon Cardozo.\n" +
    "Contacto: samuelfalcon961@gmail.com\n"+
    "Proyecto: UTEC-Programacion web."
  );
}

  const botonOscuro = document.getElementById("toggle-oscuro");

  function aplicarModoOscuro(activar) {
    document.documentElement.classList.toggle("modo-oscuro", activar);
    document.body.classList.toggle("modo-oscuro", activar);
    if (botonOscuro) {
      botonOscuro.textContent = activar ? "Modo claro" : "Modo oscuro";
    }
  }

  const guardado = localStorage.getItem("modoOscuro") === "activado";
  aplicarModoOscuro(guardado);

  if (botonOscuro) {
    botonOscuro.addEventListener("click", () => {
      const activar = !document.body.classList.contains("modo-oscuro");
      localStorage.setItem("modoOscuro", activar ? "activado" : "desactivado");
      aplicarModoOscuro(activar);
    });
  }
