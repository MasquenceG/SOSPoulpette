# CLAUDE.md

Guide pour Claude Code dans ce dépôt.

## Le projet

SOS Poulpette : site mobile minimal. Un gros bouton rouge « SOS POULPETTE » mène à `/poulpette`, qui affiche une photo aléatoire parmi celles de `frontend/src/assets/photos/` (importées par `import.meta.glob`, embarquées dans le build). React + TypeScript + Vite + React Router, sans backend.

## Environnement

Pas de Node sur la machine : tout passe par Docker.

- Dev : `docker run --rm -it -v "${PWD}/frontend:/app" -v /app/node_modules -w /app -p 5173:5173 node:22-alpine sh -c "npm ci && npm run dev -- --host"`.
- Build : `docker run --rm -v "${PWD}/frontend:/app" -v /app/node_modules -w /app node:22-alpine sh -c "npm ci && npm run build"`.
- Pas de tests : la vérification, c'est `npm run build` (`tsc -b && vite build`).

## Routage

`BrowserRouter` avec `basename={import.meta.env.BASE_URL}`. `App.tsx` renvoie vers l'accueil quand on recharge directement une autre page que la racine (comparaison avec `BASE_URL`, pas `/`).

## Déploiement

- **GitHub Pages** (repo `MasquenceG/SOSPoulpette`, public) : `.github/workflows/deploy-pages.yml` build `frontend/` à chaque push sur `master` avec `BASE_PATH=/SOSPoulpette/`, copie `index.html` en `404.html` pour les routes → https://masquenceg.github.io/SOSPoulpette/.
- **Azure** (historique) : Static Web App `swa-sos-poulpette` dans `rg-minisites`, via `pipelines/infra-pipeline.yml` et `pipelines/deploy-pipeline.yml` (Azure DevOps).
- Règle de base : `vite.config.ts` lit `base` dans `BASE_PATH` (`/` par défaut). Jamais d'URL absolue en dur vers un fichier de `public/` : préfixer avec `import.meta.env.BASE_URL`.

## Docs

À chaque changement, tenir à jour `README.md`, `ROADMAP.md` et `CHANGELOG.md` dans le même commit.
