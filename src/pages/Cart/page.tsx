import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/page'
import Footer from '../../components/Footer/page'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'

export default function Cart() {
  const navigate = useNavigate()
  const { cart, addToCart, removeFromCart, changeQty, clearCart, checkoutCart } = useCart()
  const { showToast } = useToast()

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)

  function handleCheckout() {
    showToast('✓ Order placed successfully! Thank you for your purchase.', 5000)
    setTimeout(() => { checkoutCart() }, 1500)
  }

  function handleClearCart() {
    if (window.confirm('Clear your entire cart?')) {
      clearCart()
      showToast('Cart cleared.')
    }
  }

  const featuredPicks = [
    { id: 'art1', name: 'Abstract Thoughts', artist: 'Jane Doe', year: 2024, price: 1200, img: '/images/image1.png' },
    { id: 'art2', name: 'Classic Realism Portrait', artist: 'John Smith', year: 1802, price: 3500, img: '/images/image2.png' },
  ]

  return (
    <>
      <Navbar />
      <div className="flex-1 px-6 py-12 max-w-6xl mx-auto w-full fade-in">
        {/* Page Title */}
        <div className="flex items-center justify-between flex-wrap gap-3 mb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-1">Shopping Cart 🛒</h1>
            <p className="m-0 text-gray-500">Review your selected artworks below.</p>
          </div>
          <button
            onClick={() => navigate('/gallery')}
            className="px-4 py-1.5 text-sm font-medium rounded-md bg-transparent border-2 border-[#1a1a2e] text-[#1a1a2e] cursor-pointer transition-all duration-300 hover:bg-[#1a1a2e] hover:text-white"
          >
            ← Continue Shopping
          </button>
        </div>

        {/* Two-column layout */}
        <div className="flex gap-8 items-start flex-wrap md:flex-nowrap">
          {/* Cart Items Column */}
          <div className="flex-[2] w-full">
            {cart.length === 0 ? (
              <p className="text-center py-16 text-lg text-gray-400">
                Your cart is empty.{' '}
                <button
                  onClick={() => navigate('/gallery')}
                  className="bg-none border-none text-[#d4af37] underline cursor-pointer text-lg hover:text-[#c49b2a] p-0"
                >
                  Browse Gallery →
                </button>
              </p>
            ) : (
              cart.map(item => (
                <div
                  key={item.id}
                  className="flex items-center gap-5 bg-white border border-gray-200 rounded-xl px-5 py-4 mb-4 flex-wrap transition-all duration-300 hover:shadow-lg"
                >
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-[90px] h-[80px] object-cover rounded-md flex-shrink-0 block"
                  />
                  <div className="flex-1 min-w-[150px]">
                    <h4 className="m-0 mb-1 text-lg font-semibold text-gray-900">{item.name}</h4>
                    <p className="m-0 text-[#d4af37] font-bold text-sm">${item.price.toFixed(2)} each</p>
                  </div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <button
                      onClick={() => changeQty(item.id, -1)}
                      className="px-2.5 py-1 text-sm rounded-md bg-transparent border-2 border-[#1a1a2e] text-[#1a1a2e] font-bold cursor-pointer hover:bg-[#1a1a2e] hover:text-white transition-all"
                    >
                      −
                    </button>
                    <span className="font-bold min-w-[28px] text-center text-gray-900">{item.qty}</span>
                    <button
                      onClick={() => changeQty(item.id, 1)}
                      className="px-2.5 py-1 text-sm rounded-md bg-transparent border-2 border-[#1a1a2e] text-[#1a1a2e] font-bold cursor-pointer hover:bg-[#1a1a2e] hover:text-white transition-all"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="px-2.5 py-1 text-sm rounded-md bg-red-600 text-white border-none font-medium cursor-pointer hover:bg-red-700 transition-all"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="text-lg font-extrabold text-[#d4af37] min-w-[70px] text-right">
                    ${(item.price * item.qty).toFixed(2)}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Summary Column */}
          <div className="flex-1 min-w-[260px]">
            {cart.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-xl px-7 py-7 shadow-sm sticky top-[90px]">
                <div className="flex justify-between items-center mb-3 text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-semibold">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center mb-3 text-gray-700">
                  <span>Shipping</span>
                  <span className="text-[#d4af37] font-semibold">Free</span>
                </div>
                <hr className="border-gray-200 my-3.5" />
                <div className="flex justify-between items-center text-xl font-extrabold text-gray-900 mb-5">
                  <span>Total</span>
                  <span className="text-[#d4af37]">${total.toFixed(2)}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full px-6 py-3.5 text-base font-bold rounded-xl bg-[#d4af37] text-[#1a1a2e] border-none cursor-pointer transition-all duration-300 hover:bg-[#c49b2a] hover:-translate-y-0.5 hover:shadow-xl mb-2.5"
                >
                  Proceed to Checkout →
                </button>
                <button
                  onClick={handleClearCart}
                  className="w-full px-6 py-2.5 text-sm font-medium rounded-lg bg-transparent text-gray-400 border border-gray-200 cursor-pointer hover:bg-gray-50 transition-all"
                >
                  Clear Cart
                </button>
              </div>
            )}

            {/* You May Also Like */}
            <div className="mt-6">
              <h3 className="inline-block text-lg font-bold text-gray-900 pb-2 border-b-[3px] border-[#d4af37] mb-4">
                You May Also Like
              </h3>
              {featuredPicks.map(pick => (
                <div
                  key={pick.id}
                  className="flex flex-col bg-white border border-gray-200 rounded-xl overflow-hidden w-full mb-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#d4af37]"
                >
                  <img src={pick.img} alt={pick.name} className="w-full h-[160px] object-cover block" />
                  <h3 className="px-3.5 pt-3.5 m-0 text-base font-semibold text-gray-900">{pick.name}</h3>
                  <p className="px-3.5 pt-1.5 m-0 text-sm text-gray-500">By {pick.artist} · {pick.year}</p>
                  <div className="px-3.5 pb-3.5 pt-2 flex justify-between items-center">
                    <strong className="text-[#d4af37] text-lg">${pick.price.toLocaleString()}</strong>
                    <button
                      onClick={() => {
                        addToCart(pick.id, pick.name, pick.price, pick.img)
                        showToast(`🛒 "${pick.name}" added to cart!`)
                      }}
                      className="px-3.5 py-1.5 text-sm rounded-md bg-[#d4af37] text-[#1a1a2e] font-bold border-none cursor-pointer transition-all duration-300 hover:bg-[#c49b2a]"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
