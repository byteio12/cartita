const scene = document.getElementById('scene');
document.getElementById('envelope').addEventListener('click', () => scene.classList.add('open'));
document.getElementById('cerrar').addEventListener('click', () => scene.classList.remove('open'));