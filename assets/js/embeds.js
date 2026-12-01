// Lecteurs intégrés : l'iframe n'est créée qu'au clic (aucun appel à YouTube/Spotify/Bandcamp avant).
export function initEmbeds() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.embed-load');
    if (!btn) return;
    const box = btn.closest('[data-embed-src]');
    const iframe = document.createElement('iframe');
    iframe.src = box.dataset.embedSrc;
    iframe.title = box.dataset.embedTitle || '';
    iframe.className = 'absolute inset-0 h-full w-full';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.setAttribute('allowfullscreen', '');
    iframe.loading = 'lazy';
    box.replaceChildren(iframe);
  });
}
