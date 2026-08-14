// Infra for SOS Poulpette — Azure Static Web App
// Deployed via pipelines/infra-pipeline.yml using the "rg-minisites" service connection.

@description('Azure region for all resources')
param location string = resourceGroup().location

@description('Name of the Static Web App')
param staticWebAppName string = 'stapp-sos-poulpette'

@description('SKU for the Static Web App: Free or Standard (Standard needed for custom auth / higher API limits / staging slots)')
@allowed([
  'Free'
  'Standard'
])
param staticWebAppSku string = 'Free'

@description('Repository URL (informational — the pipeline deploys via token/CLI, not GitHub Actions integration)')
param repositoryUrl string = ''

@description('Branch tracked by the Static Web App resource metadata')
param branch string = 'master'

resource staticWebApp 'Microsoft.Web/staticSites@2023-12-01' = {
  name: staticWebAppName
  location: location
  sku: {
    name: staticWebAppSku
    tier: staticWebAppSku
  }
  properties: {
    repositoryUrl: repositoryUrl
    branch: branch
    buildProperties: {
      appLocation: 'frontend'
      outputLocation: 'dist'
    }
  }
}

output staticWebAppDefaultHostname string = staticWebApp.properties.defaultHostname
