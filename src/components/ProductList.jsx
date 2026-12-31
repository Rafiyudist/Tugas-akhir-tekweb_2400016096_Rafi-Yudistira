import { useTheme } from '../contexts/ThemeContext.jsx'
import { useCart } from '../contexts/CartContext.jsx'
import { products, rupiah } from '../products.js'

export default function ProductList() {
  const { theme } = useTheme()
  const { dispatch } = useCart()

  return (
    <section>
      <h2>{theme === 'light' ? 'Menu hari ini' : 'Menu malam ini'}</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <div className="info">
              <strong>{p.name}</strong>
              <small>{p.note}</small>
            </div>
            <span>{rupiah(p.price)}</span>
            <button onClick={() => dispatch({ type: 'ADD_ITEM', product: p })}>
              Tambah
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
