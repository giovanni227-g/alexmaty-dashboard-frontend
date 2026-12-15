import { useState } from 'react'
import { toast } from 'react-toastify'
import { useAuth0 } from '@auth0/auth0-react'

function ClientNewPage() {
  const [name, setName] = useState('')
  const [surname, setSurname] = useState('')
  const [error, setError] = useState(null)
  const { getAccessTokenSilently } = useAuth0()

  function handleSubmit(e) {
    e.preventDefault()
    getAccessTokenSilently() // chiede il token ad Auth0 come promessa
      .then((token) =>
        fetch('http://localhost:3000/api/clients', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}` // checkJwt
          },
          body: JSON.stringify({ name, surname })
        })
      )
      .then((res) => {
        if (!res.ok) {
          throw new Error('Errore nella richiesta')
        }
        return res.json()
      })
      .then(() => {
        setName('')
        setSurname('')
      })
      .catch(() => {
        setError('Impossibile salvare il cliente')
        toast.error('Impossibile salvare il cliente')
      })
  }
  return (
    <div>
      <h1 className="text-3xl font-bold">Nuovo Cliente</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)} // Registriamo l'input utente in setName mediante e.target.value
        />
        <input
          type="text"
          placeholder="Cognome"
          value={surname}
          onChange={(e) => setSurname(e.target.value)}
        />
        <button type="submit">Salva</button>
        {error && <p className="text-red-600">{error}</p>}
      </form>
    </div>
  )
}

export default ClientNewPage
