import { useState } from 'react'
import { useStore } from '../store'
import { motion } from 'framer-motion'
import { CreditCard, Wallet, Smartphone, Banknote, ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'

export const Checkout = () => {
    const { cart } = useStore()
    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
    const [selectedPayment, setSelectedPayment] = useState('card')
    const [isAddingUpi, setIsAddingUpi] = useState(false)
    const [upiId, setUpiId] = useState('')
    const [confirmedUpiId, setConfirmedUpiId] = useState('')

    const paymentMethods = [
        { id: 'card', name: 'Credit/Debit Card', icon: CreditCard },
        { id: 'upi', name: 'UPI', icon: Smartphone },
        { id: 'paypal', name: 'PayPal', icon: Wallet },
        { id: 'cod', name: 'Cash on Delivery', icon: Banknote },
    ]

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-black mb-12 tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 uppercase">
                Checkout
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Left Column - Payment Methods */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-black/40 backdrop-blur-xl p-8 rounded-2xl border border-white/10">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <span className="w-2 h-8 bg-cyan-500 rounded-full"></span>
                            Payment Method
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {paymentMethods.map((method) => (
                                <button
                                    key={method.id}
                                    onClick={() => setSelectedPayment(method.id)}
                                    className={`relative p-6 rounded-xl border transition-all duration-300 flex items-center gap-4 group text-left ${selectedPayment === method.id
                                        ? 'border-cyan-500 bg-cyan-500/10 shadow-[0_0_20px_rgba(6,182,212,0.15)]'
                                        : 'border-white/10 hover:border-white/30 hover:bg-white/5'
                                        }`}
                                >
                                    <div className={`p-3 rounded-lg ${selectedPayment === method.id ? 'bg-cyan-500 text-black' : 'bg-white/10 text-gray-400 group-hover:text-white'
                                        }`}>
                                        <method.icon size={24} />
                                    </div>
                                    <span className={`font-mono text-lg ${selectedPayment === method.id ? 'text-cyan-400' : 'text-gray-400 group-hover:text-white'
                                        }`}>
                                        {method.name}
                                    </span>

                                    {selectedPayment === method.id && (
                                        <div className="absolute top-4 right-4 text-cyan-500">
                                            <Check size={20} />
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Payment Form (Mock) */}
                    {/* Payment Form */}
                    <div className="bg-black/40 backdrop-blur-xl p-8 rounded-2xl border border-white/10">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <span className="w-2 h-8 bg-purple-500 rounded-full"></span>
                            Payment Details
                        </h2>

                        {selectedPayment === 'card' && (
                            <div className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-mono text-gray-400">Cardholder Name</label>
                                        <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:outline-none focus:border-cyan-500 transition-colors" placeholder="John Doe" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-mono text-gray-400">Card Number</label>
                                        <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:outline-none focus:border-cyan-500 transition-colors" placeholder="0000 0000 0000 0000" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-mono text-gray-400">Expiry Date</label>
                                        <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:outline-none focus:border-cyan-500 transition-colors" placeholder="MM/YY" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-mono text-gray-400">CVV</label>
                                        <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:outline-none focus:border-cyan-500 transition-colors" placeholder="123" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {selectedPayment === 'upi' && (
                            <div className="space-y-4">
                                <h3 className="text-lg font-bold text-gray-200 mb-4">Pay by any UPI app</h3>

                                {/* Google Pay */}
                                <button className="w-full flex items-center justify-between p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center p-1">
                                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Google_Pay_Logo.svg/1200px-Google_Pay_Logo.svg.png" alt="Google Pay" className="w-full h-full object-contain" />
                                        </div>
                                        <span className="font-medium text-gray-200">Google Pay UPI</span>
                                    </div>
                                    <ArrowRight size={20} className="text-gray-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                                </button>

                                {/* PhonePe */}
                                <button className="w-full flex items-center justify-between p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-[#5f259f] flex items-center justify-center p-2">
                                            <span className="text-white font-bold text-xs">Pe</span>
                                        </div>
                                        <span className="font-medium text-gray-200">PhonePe UPI</span>
                                    </div>
                                    <ArrowRight size={20} className="text-gray-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                                </button>

                                <div className="border-t border-white/10 my-4"></div>

                                {/* Add New UPI ID */}
                                {!confirmedUpiId ? (
                                    <div className="space-y-4">
                                        <button
                                            onClick={() => setIsAddingUpi(!isAddingUpi)}
                                            className="w-full flex items-center justify-between p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all group"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center p-1">
                                                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/1200px-UPI-Logo-vector.svg.png" alt="UPI" className="w-full h-full object-contain" />
                                                </div>
                                                <span className="font-medium text-gray-200">Add new UPI ID</span>
                                            </div>
                                            <span className="text-cyan-500 text-sm font-bold tracking-wider">{isAddingUpi ? 'CLOSE' : 'ADD'}</span>
                                        </button>

                                        {isAddingUpi && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-4"
                                            >
                                                <div className="space-y-2">
                                                    <label className="text-sm font-mono text-gray-400">Enter UPI ID</label>
                                                    <input
                                                        type="text"
                                                        value={upiId}
                                                        onChange={(e) => setUpiId(e.target.value)}
                                                        className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                                        placeholder="username@bank"
                                                    />
                                                </div>
                                                <button
                                                    onClick={() => {
                                                        if (upiId.includes('@')) {
                                                            setConfirmedUpiId(upiId);
                                                            setIsAddingUpi(false);
                                                        }
                                                    }}
                                                    className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-lg transition-colors text-sm uppercase tracking-wider"
                                                >
                                                    Verify & Add
                                                </button>
                                            </motion.div>
                                        )}
                                    </div>
                                ) : (
                                    <div className="p-4 rounded-xl border border-cyan-500/50 bg-cyan-500/10 flex items-center justify-between group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center p-1">
                                                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/1200px-UPI-Logo-vector.svg.png" alt="UPI" className="w-full h-full object-contain" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-white">{confirmedUpiId}</p>
                                                <p className="text-xs text-cyan-400">Verified</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => {
                                                setConfirmedUpiId('');
                                                setUpiId('');
                                                setIsAddingUpi(true);
                                            }}
                                            className="text-xs text-gray-400 hover:text-white underline underline-offset-4"
                                        >
                                            Change
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}

                        {selectedPayment === 'paypal' && (
                            <div className="text-center py-8 text-gray-400">
                                <Wallet size={48} className="mx-auto mb-4 opacity-50" />
                                <p>You will be redirected to PayPal to complete your purchase securely.</p>
                            </div>
                        )}

                        {selectedPayment === 'cod' && (
                            <div className="text-center py-8 text-gray-400">
                                <Banknote size={48} className="mx-auto mb-4 opacity-50" />
                                <p>Pay with cash upon delivery. Additional verification may be required.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column - Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-black/60 backdrop-blur-xl p-8 rounded-2xl border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.1)] sticky top-24">
                        <h2 className="text-2xl font-bold mb-8 font-mono uppercase tracking-widest text-cyan-400">Order Summary</h2>

                        <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                            {cart.map((item) => (
                                <div key={item.id} className="flex gap-4 items-start">
                                    <div className="w-16 h-16 rounded-lg overflow-hidden border border-white/10 bg-white/5 shrink-0">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-bold truncate">{item.name}</h3>
                                        <p className="text-sm text-gray-400">Qty: {item.quantity}</p>
                                        <p className="text-cyan-400 font-mono text-sm mt-1">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-white/10 pt-6 space-y-4 mb-8">
                            <div className="flex justify-between text-gray-400">
                                <span>Subtotal</span>
                                <span>₹{total.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between text-gray-400">
                                <span>Shipping</span>
                                <span className="text-cyan-400">Free</span>
                            </div>
                            <div className="flex justify-between text-xl font-bold pt-4 border-t border-white/10">
                                <span>Total</span>
                                <span className="text-cyan-400">₹{total.toLocaleString('en-IN')}</span>
                            </div>
                        </div>

                        <button
                            onClick={() => {
                                if (selectedPayment === 'upi' && !confirmedUpiId) {
                                    alert('Please add a valid UPI ID');
                                    return;
                                }
                                alert(`Order Placed! Method: ${selectedPayment.toUpperCase()}${selectedPayment === 'upi' ? ` (${confirmedUpiId})` : ''}`);
                                const orderData = {
                                    items: cart,
                                    total: total,
                                    paymentMethod: selectedPayment,
                                    paymentDetails: selectedPayment === 'upi' ? { upiId: confirmedUpiId } : {}
                                };
                                console.log('Order Data:', JSON.stringify(orderData, null, 2));
                            }}
                            className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold uppercase tracking-widest rounded-xl transition-colors flex items-center justify-center gap-2 group"
                        >
                            <span>Pay Now</span>
                            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
