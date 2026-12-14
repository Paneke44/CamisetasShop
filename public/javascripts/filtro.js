// recargar con el color elegido
const selectColor = document.getElementById('color');

selectColor.addEventListener('change', function () {
  const estilo = selectColor.dataset.estilo;
  const color = selectColor.value;
  window.location.href = color
    ? '/estilo/' + estilo + '?color=' + encodeURIComponent(color)
    : '/estilo/' + estilo;
});