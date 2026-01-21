import { Link } from 'react-router-dom';
import { CheckCircle, Home, ShoppingBag } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const OrderConfirmation = () => {
    return (
        <PageTransition>
            <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="w-10 h-10 text-[var(--color-primary)]" />
                </div>

                <h1 className="text-4xl font-bold text-gray-900 mb-4">Thank You!</h1>
                <h2 className="text-2xl font-semibold text-gray-700 mb-4">Your order has been placed.</h2>

                <p className="text-gray-500 max-w-md mb-8">
                    We've received your order and are getting your plants ready for their new home.
                    You will receive an email confirmation shortly.
                </p>

                <div className="flex overflow-hidden rounded-lg border border-gray-200 mb-8 w-full max-w-sm">
                    <div className="bg-gray-50 px-4 py-3 border-r border-gray-200 font-medium text-gray-600">Order ID</div>
                    <div className="px-4 py-3 font-mono text-gray-800 bg-white flex-grow text-left">#GH-{Math.floor(100000 + Math.random() * 900000)}</div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                        to="/"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[var(--color-primary)] text-white rounded-xl font-semibold hover:bg-green-700 transition-colors shadow-lg shadow-green-900/10"
                    >
                        <Home className="w-5 h-5" />
                        Return Home
                    </Link>
                    <Link
                        to="/plants"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                    >
                        <ShoppingBag className="w-5 h-5" />
                        Continue Shopping
                    </Link>
                </div>
            </div>
        </PageTransition>
    );
};

export default OrderConfirmation;
