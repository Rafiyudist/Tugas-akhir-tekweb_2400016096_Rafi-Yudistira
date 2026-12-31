import { createContext, useContext, useReducer } from 'react'

const CartContext = createContext(null)

function cartReducer(items, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const exists = items.some((i) => i.id === action.product.id)
      if (!exists) return [...items, { ...action.product, qty: 1 }]
      return items.map((i) =>
        i.id === action.product.id ? { ...i, qty: i.qty + 1 } : i
      )
    }
    case 'REMOVE_ITEM':
      return items.filter((i) => i.id !== action.id)
    case 'UPDATE_QUANTITY':
      return items
        .map((i) => (i.id === action.id ? { ...i, qty: action.qty } : i))
        .filter((i) => i.qty > 0)
    case 'CLEAR_CART':
      return []
    default:
      return items
  }
}

function shopReducer(state, action) {
  if (action.type === 'CHECKOUT') {
    if (state.items.length === 0) return state
    const total = state.items.reduce((sum, i) => sum + i.qty * i.price, 0)
    const order = { id: state.history.length + 1, items: state.items, total }
    return { items: [], history: [order, ...state.history] }
  }
  return { ...state, items: cartReducer(state.items, action) }
}

export function CartProvider({ children }) {
  const [{ items, history }, dispatch] = useReducer(shopReducer, { items: [], history: [] })
  const totalQty = items.reduce((sum, i) => sum + i.qty, 0)
  const totalPrice = items.reduce((sum, i) => sum + i.qty * i.price, 0)

  return (
    <CartContext.Provider value={{ items, history, dispatch, totalQty, totalPrice }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart harus dipakai di dalam CartProvider')
  return context
}
