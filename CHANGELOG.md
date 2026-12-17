# Changelog

## 2026-12-17 — domaine perso

- Site servi sur https://sos-poulpette.masquence.fr/ (domaine personnalisé GitHub Pages) : le workflow builde avec la base « / ».

## 2026-12-17

- Dépôt migré d'Azure DevOps vers GitHub (`MasquenceG/SOSPoulpette`, public, historique complet).
- Publication sur GitHub Pages : https://masquenceg.github.io/SOSPoulpette/ (workflow `.github/workflows/deploy-pages.yml`, push sur `master`).
- Base Vite configurable par `BASE_PATH` ; `BrowserRouter` prend `import.meta.env.BASE_URL` comme `basename`.
- Ajout de `CLAUDE.md`, `ROADMAP.md` et `CHANGELOG.md`.
