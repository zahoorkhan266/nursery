import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPlantById } from '../services/mockData';
import { Loader2, ArrowLeft, Truck, ShieldCheck, Heart, Check } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { useCart } from '../context/CartContext';

const PlantDetails = () => {
    const { id } = useParams();
    const [plant, setPlant] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [added, setAdded] = useState(false);
    const { addToCart } = useCart();

    useEffect(() => {
        setLoading(true);
        getPlantById(id)
            .then(data => {
                setPlant(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, [id]);

    const handleAddToCart = () => {
        addToCart(plant);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    if (loading) {
        return (
            <div className="min-h-[50vh] flex justify-center items-center">
                <Loader2 className="w-8 h-8 animate-spin text-[var(--color-primary)]" />
            </div>
        );
    }

    if (error || !plant) {
        return (
            <PageTransition>
                <div className="min-h-[50vh] flex flex-col justify-center items-center text-center px-4">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Plant not found</h2>
                    <p className="text-gray-600 mb-6">The plant you are looking for doesn't exist.</p>
                    <Link to="/plants" className="text-[var(--color-primary)] hover:underline font-medium">
                        Back to Collection
                    </Link>
                </div>
            </PageTransition>
        );
    }

    return (
        <PageTransition>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Link to="/plants" className="inline-flex items-center text-gray-500 hover:text-[var(--color-primary)] mb-8 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Collection
                </Link>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                    {/* Image Section */}
                    <div className="bg-gray-100 rounded-2xl overflow-hidden aspect-[4/5] md:aspect-auto md:h-[600px]">
                        <img
                            src={plant.image}
                            alt={plant.name}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Details Section */}
                    <div className="flex flex-col">
                        <div className="mb-2">
                            <span className="bg-green-100 text-[var(--color-primary)] px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
                                {plant.category}
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{plant.name}</h1>
                        <p className="text-2xl font-semibold text-[var(--color-primary)] mb-6">${plant.price.toFixed(2)}</p>

                        <div className="prose prose-green text-gray-600 mb-8">
                            <p className="mb-4">{plant.description}</p>

                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Care Instructions</h3>
                            <p>{plant.care}</p>
                        </div>

                        <div className="flex gap-4 mb-8">
                            <button
                                onClick={handleAddToCart}
                                disabled={added}
                                className={`flex-1 font-semibold py-4 px-6 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2
                                    ${added
                                        ? 'bg-green-600 text-white cursor-default'
                                        : 'bg-[var(--color-primary)] text-white hover:bg-green-700 shadow-green-900/10'
                                    }`}
                            >
                                {added ? (
                                    <>
                                        <Check className="w-5 h-5" />
                                        Added to Cart
                                    </>
                                ) : (
                                    'Add to Cart'
                                )}
                            </button>
                            <button className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 text-gray-600 transition-colors">
                                <Heart className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Guarantees */}
                        <div className="border-t border-gray-100 pt-8 space-y-4">
                            <div className="flex items-start gap-4">
                                <Truck className="w-6 h-6 text-[var(--color-primary)] shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-semibold text-gray-900">Free Delivery</h4>
                                    <p className="text-sm text-gray-500">Free shipping on orders over $50.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <ShieldCheck className="w-6 h-6 text-[var(--color-primary)] shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-semibold text-gray-900">30-Day Guarantee</h4>
                                    <p className="text-sm text-gray-500">Happy plant or your money back.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default PlantDetails;
