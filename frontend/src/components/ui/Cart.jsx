import { useRef } from 'react'
import { X, Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react'
import { useStore } from '../../store'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

export const Cart = () => {
    const { cart, isCartOpen, toggleCart, updateQuantity, removeFromCart, clearCart } = useStore()
    const navigate = useNavigate()

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)

    return (
        <>
            <button
                onClick={() => cart.length > 0 && toggleCart()}
                className={`fixed top-6 right-6 z-[100] bg-white text-black p-3 rounded-full shadow-lg transition-transform ${cart.length > 0 ? 'hover:scale-110 cursor-pointer' : 'cursor-default opacity-80'}`}
            >
                <div className="relative">
                    <ShoppingCart size={24} />
                    {cart.length > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                            {cart.reduce((acc, item) => acc + item.quantity, 0)}
                        </span>
                    )}
                </div>
            </button>

            <AnimatePresence>
                {isCartOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={toggleCart}
                            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 20 }}
                            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#111] z-50 border-l border-white/10 p-6 flex flex-col"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-2xl font-bold">Your Cart</h2>
                                <button onClick={toggleCart} className="p-2 hover:bg-white/10 rounded-full">
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto space-y-4">
                                {cart.length === 0 ? (
                                    <div className="h-full flex items-center justify-center text-gray-500">
                                        Your cart is empty
                                    </div>
                                ) : (
                                    cart.map((item) => (
                                        <div key={item.id} className="bg-white/5 p-4 rounded-xl flex items-center gap-4">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-16 h-16 rounded-lg object-cover"
                                            />
                                            <div className="flex-1">
                                                <h3 className="font-bold">{item.name}</h3>
                                                <p className="text-gray-400">₹{item.price.toLocaleString('en-IN')}</p>
                                            </div>
                                            <div className="flex items-center gap-3 text-white">
                                                <button
                                                    onClick={() => updateQuantity(item.id, -1)}
                                                    className="p-1 hover:bg-white/10 rounded"
                                                >
                                                    <Minus size={16} />
                                                </button>
                                                <span className="w-4 text-center">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, 1)}
                                                    className="p-1 hover:bg-white/10 rounded"
                                                >
                                                    <Plus size={16} />
                                                </button>
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="p-1 hover:bg-red-500/20 text-gray-400 hover:text-red-500 rounded transition-colors ml-2"
                                                    title="Remove item"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            <div className="border-t border-white/10 pt-6">
                                <div className="flex items-center justify-between mb-6 text-xl font-bold">
                                    <span>Total</span>
                                    <span>₹{total.toLocaleString('en-IN')}</span>
                                </div>
                                <button
                                    disabled={cart.length === 0}
                                    onClick={() => {
                                        toggleCart()
                                        navigate('/checkout')
                                    }}
                                    className="w-full bg-white text-black py-4 rounded-xl font-bold hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Proceed to Checkout
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}
