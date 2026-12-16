import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router'
import { useAuth0 } from '@auth0/auth0-react'
import { toast } from 'react-toastify'

function ClientDetailPage() {
  const { id } = useParams()
  const [client, setClient] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const { getAccessTokenSilently, isAuthenticated } = useAuth0()
  useEffect(() => {
    fetch(`http://localhost:3000/api/clients/${id}`)
      .then((res) => {
        if (res.status === 404) {
          throw new Error('Cliente non trovato')
        }
        if (!res.ok) {
          throw new Error('Impossibile caricare il cliente')
        }
        return res.json()
      })
      .then((data) => {
        setClient(data)
      })
      .catch((err) => {
        if (err instanceof TypeError) {
          setError('Collegamento non riuscito')
        } else {
          setError(err.message)
        }
      })
      .finally(() => {
        setLoading(false)
      })
  }, [id])
  const navigate = useNavigate()
  function handleDelete() {
    getAccessTokenSilently()
      .then((token) =>
        fetch(`http://localhost:3000/api/clients/${id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` }
        })
      )
      .then((res) => {
        if (!res.ok) {
          throw new Error('Errore nella richiesta')
        }
        toast.success('Cliente Eliminato')
        navigate('/clienti') //Reindirizza l'utente alla pagina dei clienti
      })
      .catch(() => {
        setError('Impossibile eliminare il cliente')
        toast.error('Impossibile eliminare il cliente')
      })
  }
  return (
    <div>
      <h1 className="text-3xl font-bold">Scheda Cliente {id}</h1>
      {/* Nasconde le opzioni Elimina e Modifica a chi non è loggato */}
      {isAuthenticated && (
        <>
          <button onClick={handleDelete}>Elimina</button>
          <Link to={`/clienti/${id}/modifica`}>Modifica</Link>
        </>
      )}
      {loading && <p className="text-blue-600">Caricamento in corso...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {client && (
        <p>
          {client.name} {client.surname}
        </p>
      )}
    </div>
  )
}

export default ClientDetailPage
