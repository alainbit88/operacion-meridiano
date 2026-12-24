(function () {
  'use strict';
  var panel = document.getElementById('panel');
  var titulo = document.getElementById('panel-tit');
  var texto = document.getElementById('panel-txt');
  var ultimo = null;

  var contenidos = {
    jugar: ['Nuevo caso',
      '<p>Agente, el primer caso aún se está preparando en la Oficina Meridiano.</p>' +
      '<p>Los casos jugables llegan en los próximos días del desarrollo (motor de casos: día 6).</p>'],
    como: ['Cómo jugar',
      '<ol><li>Recibe el expediente de un robo.</li>' +
      '<li>Viaja de ciudad en ciudad e interroga a los testigos.</li>' +
      '<li>Lee las pistas geográficas y deduce el próximo destino.</li>' +
      '<li>Reúne pruebas, pide la orden de arresto y atrapa a La Urraca antes de que acabe el tiempo.</li></ol>'],
    creditos: ['Créditos',
      '<p>Idea y dirección: Alain Quintero Garcia.</p>' +
      '<p>Código bajo licencia MIT. Arte y personajes: todos los derechos reservados.</p>' +
      '<p>Juego original; no usa nombres, arte ni textos de otras franquicias.</p>']
  };

  function abrir(clave) {
    ultimo = document.activeElement;
    titulo.textContent = contenidos[clave][0];
    texto.innerHTML = contenidos[clave][1];
    panel.hidden = false;
    document.getElementById('btn-cerrar').focus();
  }
  function cerrar() {
    panel.hidden = true;
    if (ultimo) { ultimo.focus(); }
  }

  document.getElementById('btn-jugar').addEventListener('click', function () { abrir('jugar'); });
  document.getElementById('btn-como').addEventListener('click', function () { abrir('como'); });
  document.getElementById('btn-creditos').addEventListener('click', function () { abrir('creditos'); });
  document.getElementById('btn-cerrar').addEventListener('click', cerrar);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { cerrar(); } });
})();
