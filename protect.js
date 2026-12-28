// Text and pictures stay on the page: no dragging and no context menu except on links.
document.addEventListener('dragstart', (e) => { if (!e.target.closest?.('a')) e.preventDefault(); });
document.addEventListener('contextmenu', (e) => { if (!e.target.closest?.('a')) e.preventDefault(); });
