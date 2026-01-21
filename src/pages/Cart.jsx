import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

    if (cart.length === 0) {
        return (
            <PageTransition>
                <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
                    <div className="bg-green-100 p-6 rounded-full mb-6">
                        <ShoppingBag className="w-10 h-10 text-[var(--color-primary)]" />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
                    <p className="text-gray-500 mb-8 max-w-md">
                        Looks like you haven't added any plants to your collection yet.
                    </p>
                    <Link
                        to="/plants"
                        className="inline-flex items-center gap-2 px-8 py-3 bg-[var(--color-primary)] text-white rounded-xl font-semibold hover:bg-green-700 transition-colors shadow-lg shadow-green-900/10"
                    >
                        Start Shopping <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </PageTransition>
        );
    }

    return (
        <PageTransition>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-6">
                        {cart.map((item) => (
                            <div key={item.id} className="bg-white p-4 rounded-2xl flex gap-6 shadow-sm border border-gray-100 items-center">
                                <div className="w-24 h-24 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="flex-grow">
                                    <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                                    <p className="text-[var(--color-primary)] font-semibold">${item.price.toFixed(2)}</p>
                                    <p className="text-xs text-gray-500 mt-1">{item.category}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        className="p-1 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
                                        disabled={item.quantity <= 1}
                                    >
                                        <Minus className="w-4 h-4" />
                                    </button>
                                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="p-1 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </button>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                    aria-label="Remove item"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-gray-50 p-6 rounded-2xl sticky top-24">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Shipping</span>
                                    <span className="text-[var(--color-primary)] font-medium">Free</span>
                                </div>
                                <div className="border-t border-gray-200 pt-4 flex justify-between text-lg font-bold text-gray-900">
                                    <span>Total</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                            </div>
                            <Link
                                to="/checkout"
                                className="block w-full bg-[var(--color-primary)] text-white font-bold py-4 rounded-xl hover:bg-green-700 transition-colors shadow-lg shadow-green-900/10 mb-4 text-center"
                            >
                                Checkout
                            </Link>
                            <Link to="/plants" className="block text-center text-sm text-gray-500 hover:text-gray-900 transition-colors">
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default Cart;
