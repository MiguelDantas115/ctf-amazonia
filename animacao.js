window.addEventListener('load', () => {
  const titulo = document.getElementById('titulo');
  titulo.classList.add('animado');
});
window.addEventListener('load', () => {
  const titulo = document.getElementById('titulo');
  const subtitulo = document.getElementById('subtitulo');
  
  if(titulo) titulo.classList.add('animado');
  if(subtitulo) subtitulo.classList.add('animado');
});
