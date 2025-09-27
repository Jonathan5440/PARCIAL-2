// Funciones DOM solicitadas (mostrar/ocultar, agregar texto, eliminar, seleccionar, aplicar estilos, manejo de errores)
document.addEventListener('DOMContentLoaded', () => {
  const desc = document.getElementById('desc');
  const btnToggleDesc = document.getElementById('btnToggleDesc');
  const btnDownload = document.getElementById('btnDownload');
  const btnPurchase = document.getElementById('btnPurchase');
  const searchForm = document.getElementById('searchForm');
  const searchInput = document.getElementById('searchInput');
  const gallery = document.getElementById('gallery');
  const videoPlay = document.getElementById('videoPlay');
  const videoStatus = document.getElementById('videoStatus');
  const btnShare = document.getElementById('btnShare');

  // Mostrar / ocultar con validación + try/catch
  btnToggleDesc.addEventListener('click', () => {
    try{
      if(!desc) throw new Error('No se encontró la descripción.');
      const hidden = desc.style.display === 'none';
      desc.style.display = hidden ? 'block' : 'none';
      btnToggleDesc.textContent = hidden ? 'Ocultar' : 'Mostrar';
    }catch(err){
      alert('Error al cambiar visibilidad: ' + err.message);
    }
  });

  // "Download": genera un archivo .txt en tiempo real
  btnDownload.addEventListener('click', () => {
    const blob = new Blob([
      'Gracias por descargar.\n',
      'Este archivo se generó con JavaScript (DOM + Blob).'
    ], {type:'text/plain'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'demo-download.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  // "Purchase": aplica estilo y estado
  btnPurchase.addEventListener('click', () => {
    btnPurchase.classList.toggle('outline');
    btnPurchase.textContent = btnPurchase.classList.contains('outline') ? 'Purchase' : 'Purchased ✔';
  });

  // Búsqueda (filtra la galería por título/alt)
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = searchInput.value.trim().toLowerCase();
    const items = [...gallery.querySelectorAll('figure')];
    items.forEach(fig => {
      const title = (fig.dataset.title || '').toLowerCase();
      fig.style.display = !q || title.includes(q) ? '' : 'none';
    });
  });

  // Selección en galería + eliminar con tecla Supr
  gallery.addEventListener('click', (e) => {
    const fig = e.target.closest('figure');
    if(!fig) return;
    fig.classList.toggle('selected');
  });
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Delete'){
      const selected = gallery.querySelector('.selected');
      if(selected) selected.remove();
    }
  });

  // Simulación de video play/pause
  let playing = false;
  videoPlay.addEventListener('click', () => {
    playing = !playing;
    videoStatus.textContent = playing ? 'Reproduciendo...' : 'Detenido';
  });

  // Compartir (Web Share API si existe)
  btnShare.addEventListener('click', async () => {
    const data = { title: 'WireDemo', text: 'Mira este layout tipo newsletter', url: location.href };
    try{
      if(navigator.share){ await navigator.share(data); }
      else{ prompt('Copia el enlace:', location.href); }
    }catch(err){
      console.warn('Usuario canceló compartir', err);
    }
  });

  // Ejemplo de selección de elementos y aplicar estilos
  document.getElementById('nav-download').addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('.gallery')?.scrollIntoView({behavior:'smooth'});
  });
});
