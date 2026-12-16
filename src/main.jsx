import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Auth0Provider } from '@auth0/auth0-react'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Auth0Provider sta fuori da App: ogni pagina e componente può chiedere "chi è loggato?" */}
    <Auth0Provider
      domain={import.meta.env.VITE_AUTH_DOMAIN} // <- da .env.local: l'indirizzo del tuo tenant Auth0
      clientId={import.meta.env.VITE_AUTH_CLIENT_ID} // <- identifica l'app React, non è un segreto
      authorizationParams={{
        redirect_uri: window.location.origin, // <- dopo il login Auth0 ti riporta qui (localhost:5173)
        audience: import.meta.env.VITE_AUTH0_AUDIENCE // <- per quale API è il token: deve combaciare con quello del backend
      }}
      useRefreshTokens // <- rinnova il token da solo, senza rimandarti al login
      cacheLocation="localstorage" // <- il login resta anche dopo un refresh della pagina
      onRedirectCallback={(appState) => {
        window.location.replace(appState?.returnTo || '/') // <- torna alla pagina salvata prima del login; se non c'è, la home
      }}
    >
      <App />
    </Auth0Provider>
  </StrictMode>
)
