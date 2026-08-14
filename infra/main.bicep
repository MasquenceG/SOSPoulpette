// Infra for SOS Poulpette — Azure Static Web App
// Deployed via pipelines/infra-pipeline.yml using the "rg-minisites" service connection.

@description('Azure region for all resources')
param location string = resourceGroup().location

@description('Name of the Static Web App')
param staticWebAppName string = 'swa-sos-poulpette'

@description('SKU for the Static Web App: Free or Standard (Standard needed for custom auth / higher API limits / staging slots)')
@allowed([
  'Free'
  'Standard'
])
param staticWebAppSku string = 'Free'

resource staticWebApp 'Microsoft.Web/staticSites@2023-12-01' = {
  name: staticWebAppName
  location: location
  sku: {
    name: staticWebAppSku
    tier: staticWebAppSku
  }
  properties: {
    buildProperties: {
      appLocation: 'frontend'
      outputLocation: 'dist'
    }
  }
}

output staticWebAppDefaultHostname string = staticWebApp.properties.defaultHostname
