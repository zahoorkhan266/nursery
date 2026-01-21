import { Leaf } from 'lucide-react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';

const About = () => {
    return (
        <PageTransition>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-4"
                    >
                        About GreenHaven
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-500 max-w-2xl mx-auto"
                    >
                        Cultivating joy, one plant at a time.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=1000"
                            alt="Greenhouse interior"
                            className="rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300"
                        />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
                        <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                            Started in 2020, GreenHaven began as a small backyard project and blossomed into a community for plant lovers.
                            We believe that everyone deserves a green sanctuary in their home.
                        </p>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            Our plants are ethically sourced and grown with sustainable practices. We work directly with growers to ensure
                            that every plant you receive is healthy, happy, and ready to thrive.
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="bg-[var(--color-beige)] rounded-3xl p-8 md:p-12"
                >
                    <div className="flex flex-col md:flex-row gap-12">
                        <div className="flex-1">
                            <div className="bg-white p-4 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                                <Leaf className="w-8 h-8 text-[var(--color-primary)]" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
                            <p className="text-gray-600">
                                To reconnect people with nature by making plant parenthood accessible, educational, and rewarding.
                            </p>
                        </div>
                        <div className="flex-1">
                            <div className="bg-white p-4 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                                <span className="text-2xl">🤝</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Our Values</h3>
                            <p className="text-gray-600">
                                Sustainability, Community, and Education. We're not just selling plants; we're growing a greener future together.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </PageTransition>
    );
};

export default About;
