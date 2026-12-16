import { useState } from 'react'
import { toast } from 'react-toastify'
import { useAuth0 } from '@auth0/auth0-react'

function ProductNewPage() {
  const [name, setName] = useState('')
  const [brand, setBrand] = useState('')
  const [quantity, setQuantity] = useState('')
  const [image, setImage] = useState(null) // null = nessuna foto scelta
  const { getAccessTokenSilently } = useAuth0()

  function handleSubmit(e) {
    e.preventDefault()
    const formData = new FormData() // FormData è Testo + File insieme e permette a multer di leggere. (json.string è solo per testo)
    formData.append('name', name)
    formData.append('brand', brand)
    formData.append('quantity', quantity)
    if (image) formData.append('image', image)

    getAccessTokenSilently()
      .then((token) =>
        fetch('http://localhost:3000/api/products', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          body: formData
        })
      )
      .then((res) => {
        if (!res.ok) throw new Error('Errore nella richiesta')
        return res.json()
      })
      .then(() => {
        toast.success('Prodotto salvato')
        setName('')
        setBrand('')
        setQuantity('')
        setImage(null)
      })
      .catch(() => toast.error('Impossibile salvare il prodotto'))
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Nuovo prodotto</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Marca"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        />
        <input
          type="number"
          placeholder="Quantità"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />{' '}
        {/* Il file si trova in e.target.files[0] e non si legge da value */}
        <button type="submit">Salva</button>
      </form>
    </div>
  )
}

export default ProductNewPage
