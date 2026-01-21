import { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import PlantCard from '../components/PlantCard';
import { getPlants } from '../services/mockData';
import { Loader2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const Home = () => {
    const [featuredPlants, setFeaturedPlants] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getPlants().then(data => {
            // Feature first 3 plants
            setFeaturedPlants(data.slice(0, 3));
            setLoading(false);
        });
    }, []);

    return (
        <PageTransition>
            <div className="flex flex-col min-h-screen">
                <Hero />

                {/* Featured Section */}
                <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
                    <div className="flex justify-between items-end mb-10">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900">Featured Plants</h2>
                            <p className="mt-2 text-gray-600">Hand-picked favorites just for you.</p>
                        </div>
                        <Link to="/plants" className="hidden sm:flex items-center gap-2 text-[var(--color-primary)] font-semibold hover:text-green-700 transition">
                            View all <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-20">
                            <Loader2 className="w-8 h-8 animate-spin text-[var(--color-primary)]" />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {featuredPlants.map(plant => (
                                <PlantCard key={plant.id} plant={plant} />
                            ))}
                        </div>
                    )}

                    <div className="mt-8 sm:hidden">
                        <Link to="/plants" className="flex items-center justify-center gap-2 text-[var(--color-primary)] font-semibold hover:text-green-700 transition">
                            View all plants <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </section>

                {/* Benefit Section (Optional Polish) */}
                <section className="bg-[var(--color-beige)] py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                            <div className="p-6">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl shadow-sm">🌱</div>
                                <h3 className="text-lg font-bold mb-2">Sustainably Grown</h3>
                                <p className="text-gray-600">Nurtured with organic methods and eco-friendly practices.</p>
                            </div>
                            <div className="p-6">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl shadow-sm">🚚</div>
                                <h3 className="text-lg font-bold mb-2">Secure Shipping</h3>
                                <p className="text-gray-600">Carefully packaged to arrive at your door fresh and healthy.</p>
                            </div>
                            <div className="p-6">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl shadow-sm">💚</div>
                                <h3 className="text-lg font-bold mb-2">Plant Guarantee</h3>
                                <p className="text-gray-600">If your plant isn't happy within 30 days, we'll replace it.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </PageTransition>
    );
};

export default Home;
