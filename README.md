# SOS Poulpette

Site mobile très simple : fond bleu clair avec un bouton rouge rond "SOS POULPETTE" au centre. Un appui amène sur une page affichant une photo aléatoire (format portrait) parmi les photos embarquées dans le site.

## Architecture

- **Frontend**: React + TypeScript, built with Vite (`frontend/`)
- **Backend**: None — static frontend only, photos embarquées comme assets buildés
- **Hosting**: Azure Static Web Apps (`swa-sos-poulpette`)
- **Infra as code**: Bicep (`infra/main.bicep`)
- **CI/CD**: Azure DevOps pipelines (`pipelines/`), deploying via le service connection `rg-minisites`

## Repository layout

```
.
├── frontend/                      React + TypeScript + Vite app
│   └── src/assets/photos/         Photos de la poulpette (à ajouter manuellement)
├── infra/                         Templates Bicep pour la Static Web App
├── pipelines/
│   ├── infra-pipeline.yml         Provisionne/actualise les ressources Azure
│   └── deploy-pipeline.yml        Build et déploie le frontend
└── README.md
```

## Ajouter des photos

Dépose simplement les images (`.png`, `.jpg`, `.jpeg`, `.webp`) dans [frontend/src/assets/photos/](frontend/src/assets/photos/). Elles sont importées automatiquement via `import.meta.glob` et embarquées dans le build — aucune modification de code nécessaire. Privilégie des photos au format portrait (téléphone).

## Local development

```bash
cd frontend
npm install
npm run dev
```

## GitHub Pages

En ligne sur **https://masquenceg.github.io/SOSPoulpette/**, publié par `.github/workflows/deploy-pages.yml` à chaque push sur `master` : build Vite (`frontend/`) avec `BASE_PATH=/SOSPoulpette/`, puis `index.html` copié en `404.html` pour les routes React Router. Le `BrowserRouter` prend `import.meta.env.BASE_URL` comme `basename`.

## Infrastructure

Les ressources sont définies dans `infra/main.bicep` et déployées via `pipelines/infra-pipeline.yml`, ciblant le resource group `rg-minisites` en `westeurope`, via le service connection Azure DevOps `rg-minisites`.

Lance d'abord le pipeline infra (ou après toute modification sous `infra/`) avant le pipeline de déploiement — ce dernier suppose que la Static Web App existe déjà.

## Deployment

`pipelines/deploy-pipeline.yml` se déclenche sur les push vers `master` qui touchent `frontend/`. Il build le frontend (`npm run build`) et le déploie sur la Static Web App.

## Pipelines setup checklist

- [ ] Confirmer que le service connection `rg-minisites` a accès au resource group `rg-minisites`
- [ ] Lancer `pipelines/infra-pipeline.yml` une première fois pour provisionner la Static Web App
- [ ] Récupérer le deployment token de la Static Web App et le stocker comme variable secrète de pipeline `AZURE_STATIC_WEB_APPS_API_TOKEN` (ou basculer sur la variante az-cli documentée en commentaire dans `deploy-pipeline.yml`)
- [ ] Lancer `pipelines/deploy-pipeline.yml` pour publier le site
