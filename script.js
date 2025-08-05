// Esperar a que la página se haya cargado completamente
document.addEventListener( 'DOMContentLoaded', function () {
  // Seleccionar el botón por su ID
  const btn = document.getElementById('btn-info'); //Busca un elemento que tenga el atributo id="btn-info"

  // Añade evento de clic
  btn.addEventListener('click', function () {
    alert('¡Sabías que los gatos pueden pasar hasta 14 horas dormidos?');
  });
});