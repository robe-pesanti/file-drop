// Funzioni condivise tra index.html (upload) e d.html (download)

// Ricava owner/repo quando il sito gira su GitHub Pages (utente.github.io/repo/)
function detectRepo() {
  const host = location.hostname;
  if (host.endsWith('.github.io')) {
    const owner = host.split('.')[0];
    const repo = location.pathname.split('/')[1] || (owner + '.github.io');
    return owner + '/' + repo;
  }
  return '';
}

// Cartella base del sito (per costruire il link alla pagina download)
function siteBase() {
  const p = location.pathname.replace(/[^/]*$/, '');
  return location.origin + p;
}

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
  if (bytes < 1073741824) return (bytes / 1048576).toFixed(1) + ' MB';
  return (bytes / 1073741824).toFixed(2) + ' GB';
}
