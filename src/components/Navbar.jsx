import { useTheme } from '../contexts/ThemeContext.jsx'
import { useCart } from '../contexts/CartContext.jsx'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { totalQty } = useCart()

  return (
    <header>
      <h1>Toko Kopi</h1>
      <a href="#keranjang">Keranjang ({totalQty})</a>
      <button onClick={toggleTheme}>
        {theme === 'light' ? 'Mode gelap' : 'Mode terang'}
      </button>
    </header>
  )
}
