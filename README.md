# Alex & Maty Dashboard: frontend

La dashboard interna del salone Alex & Maty, a Napoli. È il progetto finale del master Boolean: serve al salone per tenere la scheda di ogni cliente e, più avanti, il magazzino dei prodotti.

Il backend è in [alexmaty-dashboard-backend](https://github.com/giovanni227-g/alexmaty-dashboard-backend).

## Cosa fa oggi

- **Clienti:** lista, scheda del singolo cliente, creazione, modifica ed eliminazione.
- **Login con Auth0**, dal pulsante nell'header. Leggere i clienti è libero. Creare, modificare ed eliminare richiede il login: il frontend chiede il token ad Auth0 e lo manda al backend, che controlla che sia il titolare.
- **Notifiche** dopo ogni salvataggio o eliminazione (React Toastify).

Dashboard e magazzino per ora sono solo pagine vuote: li sto costruendo.

## Stack

React 19, Vite, Tailwind CSS 4, React Router, Auth0 (`@auth0/auth0-react`), React Toastify.

## Pagine

| Percorso | Pagina |
|---|---|
| `/` | Dashboard |
| `/clienti` | Lista clienti |
| `/clienti/nuovo` | Nuovo cliente |
| `/clienti/:id` | Scheda cliente, con il pulsante elimina |
| `/clienti/:id/modifica` | Modifica cliente |
| `/magazzino` | Magazzino |

## Avvio

Serve il backend acceso su `http://localhost:3000`.

Crea `.env.local` con i dati della tua applicazione Auth0:

```env
VITE_AUTH_DOMAIN=il-tuo-tenant.eu.auth0.com
VITE_AUTH_CLIENT_ID=...
VITE_AUTH0_AUDIENCE=...
```

L'audience deve essere la stessa configurata nel backend. Poi:

```bash
pnpm install
pnpm run dev
```

L'app parte su `http://localhost:5173`.
