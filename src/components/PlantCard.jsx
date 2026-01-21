import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { ShoppingCart, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

const PlantCard = ({ plant }) => {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    const handleAddToCart = (e) => {
        e.preventDefault(); // Prevent navigating to details page
        addToCart(plant);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full"
        >
            <div className="relative overflow-hidden aspect-[4/5] bg-gray-100">
                <img
                    src={plant.image}
                    alt={plant.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                />
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                        onClick={handleAddToCart}
                        disabled={added}
                        className={`p-2 rounded-full shadow-md transition-colors ${added
                                ? 'bg-green-500 text-white'
                                : 'bg-white text-gray-700 hover:text-[var(--color-primary)] hover:bg-gray-50'
                            }`}
                        title="Add to Cart"
                    >
                        {added ? <Check className="h-5 w-5" /> : <ShoppingCart className="h-5 w-5" />}
                    </button>
                </div>
                <div className="absolute top-3 left-3">
                    <span className="bg-white/90 backdrop-blur-sm text-xs font-semibold px-2 py-1 rounded-md text-gray-700 uppercase tracking-wide">
                        {plant.category}
                    </span>
                </div>
            </div>

            <div className="p-5 flex flex-col flex-grow">
                <Link to={`/plants/${plant.id}`} className="block">
                    <h3 className="text-lg font-bold text-gray-800 mb-1 hover:text-[var(--color-primary)] transition-colors line-clamp-1">
                        {plant.name}
                    </h3>
                </Link>
                <div className="flex justify-between items-center mt-auto pt-3">
                    <span className="text-xl font-semibold text-[var(--color-primary)]">
                        ${plant.price.toFixed(2)}
                    </span>
                    <Link
                        to={`/plants/${plant.id}`}
                        className="text-sm font-medium text-gray-500 hover:text-[var(--color-primary)] underline decoration-transparent hover:decoration-current transition-all"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

PlantCard.propTypes = {
    plant: PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        price: PropTypes.number.isRequired,
        category: PropTypes.string.isRequired,
        image: PropTypes.string.isRequired,
    }).isRequired,
};

export default PlantCard;
