import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// ApolloClient is the core client class; InMemoryCache stores query results locally
import { ApolloClient, InMemoryCache } from '@apollo/client/core'
// ApolloProvider makes the Apollo client available to all components in the tree via React context
import { ApolloProvider } from '@apollo/client/react'
// HttpLink connects Apollo Client to the GraphQL server over HTTP
import { HttpLink } from '@apollo/client/link/http'

// Create the Apollo Client instance.
// - link: defines the network transport (HTTP) pointing to our GraphQL server
// - cache: InMemoryCache stores and normalises query results to avoid redundant network requests
const client = new ApolloClient({
  link: new HttpLink({ uri: 'http://localhost:4000/' }),
  cache: new InMemoryCache()
})

// Mount the React app into the #root div.
// StrictMode enables additional development warnings.
// ApolloProvider wraps the entire app so any component can access the Apollo client.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  </StrictMode>,
)
