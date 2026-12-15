import { NavLink } from 'react-router'
import { useAuth0 } from '@auth0/auth0-react'

function Header() {
  const { isAuthenticated, loginWithRedirect, logout } = useAuth0() // <- chiede al Provider chi è loggato
  return (
    <header className="bg-gray-800 text-white py-4">
      <div className="container mx-auto text-center">
        <h1 className="text-3xl font-bold">DH Alex & Maty</h1>
        <nav>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `mx-3 ${isActive ? 'text-white font-bold' : 'text-gray-300 hover:text-white'}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/clienti"
            className={({ isActive }) =>
              `mx-3 ${isActive ? 'text-white font-bold' : 'text-gray-300 hover:text-white'}`
            }
          >
            Clienti
          </NavLink>
          <NavLink
            to="/magazzino"
            className={({ isActive }) =>
              `mx-3 ${isActive ? 'text-white font-bold' : 'text-gray-300 hover:text-white'}`
            }
          >
            Magazzino
          </NavLink>
          {isAuthenticated ? (
            <button
              onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })} // <- dopo l'uscita torna alla home
              className="mx-3 text-gray-300 hover:text-white"
            >
              Esci
            </button>
          ) : (
            <button
              onClick={() => loginWithRedirect()}
              className="mx-3 text-gray-300 hover:text-white"
            >
              Accedi
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}
export default Header
