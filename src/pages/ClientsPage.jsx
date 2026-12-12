import { useState, useEffect } from 'react'
import { Link } from 'react-router'
function ClientsPage() {
  const [clients, setClients] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    fetch('http://localhost:3000/api/clients')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Errore nella richiesta')
        }
        return res.json()
      })
      .then((data) => {
        setClients(data)
      })
      .catch(() => {
        setError('Impossibile caricare i dati dei clienti')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])
  return (
    <div>
      <h1 className="text-3xl font-bold">Clienti</h1>
      <Link to="/clienti/nuovo">Nuovo cliente</Link>
      {error && <p className="text-red-600">{error}</p>}
      {loading && <p className="text-blue-600">Caricamento in corso...</p>}
      <ul>
        {clients.map((client) => (
          <li key={client.id}>
            {client.name} {client.surname}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ClientsPage
