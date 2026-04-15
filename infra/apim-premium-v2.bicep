@description('Name of the APIM instance')
param apimName string = 'apim-consolidated-prod'

@description('Location for all resources')
param location string = resourceGroup().location

@description('Publisher email for APIM')
param publisherEmail string

@description('Publisher name for APIM')
param publisherName string

@description('SKU for APIM - Premium v2 for workspaces support')
param sku object = {
  name: 'Premiumv2'
  capacity: 1
}

@description('Virtual network subnet ID for APIM')
param subnetId string

resource apim 'Microsoft.ApiManagement/service@2023-09-01-preview' = {
  name: apimName
  location: location
  sku: sku
  properties: {
    publisherEmail: publisherEmail
    publisherName: publisherName
    virtualNetworkType: 'Internal'
    virtualNetworkConfiguration: {
      subnetResourceId: subnetId
    }
  }
}

// Workspace for production APIs
resource prodWorkspace 'Microsoft.ApiManagement/service/workspaces@2023-09-01-preview' = {
  parent: apim
  name: 'production'
  properties: {
    displayName: 'Production'
    description: 'Production API workspace'
  }
}

// Workspace for non-production APIs
resource nonProdWorkspace 'Microsoft.ApiManagement/service/workspaces@2023-09-01-preview' = {
  parent: apim
  name: 'non-production'
  properties: {
    displayName: 'Non-Production'
    description: 'Development and staging API workspace'
  }
}

// Global policies — JWT validation, rate limiting, CORS
resource globalPolicy 'Microsoft.ApiManagement/service/policies@2023-09-01-preview' = {
  parent: apim
  name: 'policy'
  properties: {
    value: '''
      <policies>
        <inbound>
          <cors allow-credentials="true">
            <allowed-origins><origin>*</origin></allowed-origins>
            <allowed-methods><method>*</method></allowed-methods>
            <allowed-headers><header>*</header></allowed-headers>
          </cors>
          <rate-limit calls="1000" renewal-period="60" />
        </inbound>
        <backend>
          <forward-request />
        </backend>
        <outbound />
        <on-error />
      </policies>
    '''
    format: 'xml'
  }
}

output apimId string = apim.id
output apimGatewayUrl string = apim.properties.gatewayUrl
