import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router'
import { toast } from 'react-toastify'
import { useAuth0 } from '@auth0/auth0-react'

function ClientEditPage() {
  const { id } = useParams()
  const [name, setName] = useState('')
  const [surname, setSurname] = useState('')
  const { getAccessTokenSilently } = useAuth0()
  useEffect(() => {
    fetch(`http://localhost:3000/api/clients/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setName(data.name)
        setSurname(data.surname)
      })
  }, [id])
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  function handleSubmit(e) {
    e.preventDefault()
    getAccessTokenSilently()
      .then((token) =>
        fetch(`http://localhost:3000/api/clients/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ name, surname })
        })
      )
      .then((res) => {
        if (!res.ok) {
          throw new Error('Errore nella richiesta')
        }
        toast.success('Modifiche Salvate')
        navigate(`/clienti/${id}`)
      })
      .catch(() => {
        setError('Impossibile salvare le modifiche')
        toast.error('Impossibile salvare il modifiche')
      })
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Modifica cliente</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        <input type="text" value={surname} onChange={(e) => setSurname(e.target.value)} />
        <button type="submit">Salva</button>
        {error && <p className="text-red-600">{error}</p>}
      </form>
    </div>
  )
}

export default ClientEditPage
