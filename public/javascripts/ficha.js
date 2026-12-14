// cambiar la imagen principal
const principal = document.getElementById('principal');
const miniaturas = document.querySelectorAll('.mini');

miniaturas.forEach(function (mini) {
  mini.addEventListener('click', function () {
    principal.src = mini.src;
    miniaturas.forEach(function (m) { m.classList.remove('seleccionada'); });
    mini.classList.add('seleccionada');
  });
});

// confirmar antes de eliminar
const formEliminar = document.getElementById('form-eliminar');
if (formEliminar) {
  formEliminar.addEventListener('submit', function (e) {
    if (!confirm('¿Seguro que quieres eliminar esta camiseta?')) {
      e.preventDefault();
    }
  });
}