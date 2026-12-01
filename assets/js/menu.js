// Menu mobile : à l'ouverture et à la fermeture, la barre change d'état d'un coup.
// Sans ça, la barre et le logo gardaient leur fondu de 0,5 s (prévu pour le défilement)
// alors que le panneau apparaît instantanément → affichage en décalage.
export function initMenu() {
  const menu = document.querySelector('.mobile-menu');
  const header = document.querySelector('.site-header');
  if (!menu || !header) return;

  menu.querySelector('summary')?.addEventListener('click', () => {
    header.classList.add('no-anim');
    // on remet les transitions deux images plus tard, une fois le nouvel état affiché
    requestAnimationFrame(() => requestAnimationFrame(() => header.classList.remove('no-anim')));
  });
}
