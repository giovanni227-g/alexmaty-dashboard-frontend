import { useState } from 'react'
import { toast } from 'react-toastify'

function ClientNewPage() {
  const [name, setName] = useState('')
  const [surname, setSurname] = useState('')
  const [error, setError] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    fetch('http://localhost:3000/api/clients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, surname }) //il body è testo, loggetto va convertito in json
    })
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
