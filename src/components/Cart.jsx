import { useTheme } from '../contexts/ThemeContext.jsx'
import { useCart } from '../contexts/CartContext.jsx'
import { rupiah } from '../products.js'

export default function Cart() {
  const { theme } = useTheme()
  const { items, history, dispatch, totalPrice } = useCart()
  const setQty = (id, qty) => dispatch({ type: 'UPDATE_QUANTITY', id, qty })

  return (
    <aside id="keranjang">
      <h2>Keranjang</h2>
      {items.length === 0 ? (
        <p>
          Masih kosong. Pilih menu untuk {theme === 'light' ? 'hari' : 'malam'} ini.
        </p>
      ) : (
        <>
          <ul>
            {items.map((i) => (
              <li key={i.id}>
                <div className="info">
                  <strong>{i.name}</strong>
                  <small>{rupiah(i.price * i.qty)}</small>
                </div>
                <button aria-label={`Kurangi ${i.name}`} onClick={() => setQty(i.id, i.qty - 1)}>−</button>
                <span>{i.qty}</span>
                <button aria-label={`Tambah ${i.name}`} onClick={() => setQty(i.id, i.qty + 1)}>+</button>
                <button onClick={() => dispatch({ type: 'REMOVE_ITEM', id: i.id })}>Hapus</button>
              </li>
            ))}
          </ul>
          <p className="total">Total {rupiah(totalPrice)}</p>
          <button onClick={() => dispatch({ type: 'CHECKOUT' })}>Checkout</button>{' '}
          <button onClick={() => dispatch({ type: 'CLEAR_CART' })}>Kosongkan</button>
        </>
      )}

      {history.length > 0 && (
        <>
          <h2>Riwayat pesanan</h2>
          <ul>
            {history.map((order) => (
              <li key={order.id}>
                <div className="info">
                  <strong>Pesanan #{order.id}</strong>
                  <small>{order.items.map((i) => `${i.name} x${i.qty}`).join(', ')}</small>
                </div>
                <span>{rupiah(order.total)}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </aside>
  )
}
