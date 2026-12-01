# Site Verb Trio

Hugo + Tailwind CSS v4, hébergé sur Netlify, admin Decap CMS (Decap Turbo). Bilingue FR (par défaut) / EN.

## Lancer en local

```bash
npm install
npm run dev          # http://localhost:1313
```

Admin en local : dans un 2e terminal `npm run cms`, puis http://localhost:1313/admin/

En local, la version anglaise est toujours visible (http://localhost:1313/en/), même quand elle est masquée en ligne : voir `config/development/hugo.toml`. Pour l'afficher ou la masquer en ligne : `disabled` dans la section `[languages.en]` de `hugo.toml`.

## Où sont les choses

| Quoi | Fichier |
|---|---|
| Réglages, menus, réseaux sociaux | `hugo.toml` |
| Accueil (accroche, image d'intro, vidéo live) | `content/_index.fr.md` / `.en.md` |
| Concerts (1 fichier par langue) | `content/concerts/dates/` |
| Albums | `content/musique/<album>/index.fr.md` (ex. `voyage/`, `symbiose/`) |
| Le trio, Médias, Contact, Mentions légales | `content/<page>/index.fr.md` |
| Textes de l'interface (boutons…) | `i18n/fr.toml`, `i18n/en.toml` |
| Couleurs, polices | `assets/css/main.css` (bloc `@theme`) |
| Animation des scènes de l'accueil | `assets/js/scenes.js` |
| Admin Decap | `static/admin/config.yml` |

Les contenus entre crochets `[…]` et les concerts « exemple » sont provisoires.

## Mise en ligne (à faire)

1. Créer le dépôt GitHub et pousser (`main`).
2. Netlify : importer le dépôt (build et dossier déjà réglés dans `netlify.toml`), brancher `verbtrio.fr` et `verbtrio.com`.
3. Netlify Forms : activer la détection des formulaires, notification par mail vers `contact@verbtrio.fr`.
4. Decap Turbo : créer le site (config path `static/admin/config.yml`), installer l'appli GitHub, coller le `turbo_site_id` dans `static/admin/config.yml`.
5. Build quotidien : créer un build hook Netlify, l'ajouter dans GitHub en secret `NETLIFY_BUILD_HOOK`.
