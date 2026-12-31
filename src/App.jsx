import Navbar from './components/Navbar.jsx'
import ProductList from './components/ProductList.jsx'
import Cart from './components/Cart.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <ProductList />
        <Cart />
      </main>
    </>
  )
}
