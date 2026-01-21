import { motion } from 'framer-motion';
import { Sprout, Users, Briefcase, Shovel, Sun, Droplets, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { Link } from 'react-router-dom';

const Services = () => {
    const services = [
        {
            icon: <Sprout className="w-8 h-8 text-white" />,
            title: "Plant Care Consultations",
            description: "Struggling to keep your green friends alive? Our experts provide personalized care plans, analyzing your space's light, humidity, and your lifestyle to ensure your plants thrive.",
            color: "bg-green-500"
        },
        {
            icon: <Briefcase className="w-8 h-8 text-white" />,
            title: "Office Greening",
            description: "Transform your workspace into a productive oasis. We design, install, and maintain office plantscapes that boost morale, purify air, and impress clients.",
            color: "bg-teal-500"
        },
        {
            icon: <Shovel className="w-8 h-8 text-white" />,
            title: "Repotting & Maintenance",
            description: "Plants outgrowing their pots? We handle the messy work. Our repotting service includes premium soil mixes, root health checks, and appropriate vessel sizing.",
            color: "bg-emerald-500"
        },
        {
            icon: <Users className="w-8 h-8 text-white" />,
            title: "Event Plant Rental",
            description: "Make your event unforgettable with lush greenery. From weddings to corporate galas, we provide short-term plant rentals to create natural, stunning atmospheres.",
            color: "bg-lime-500"
        },
        {
            icon: <Sun className="w-8 h-8 text-white" />,
            title: "Landscape Design",
            description: "Extend your living space outdoors. Our landscape architects design functional, sustainable, and beautiful gardens tailored to your property and climate.",
            color: "bg-cyan-500"
        },
        {
            icon: <Droplets className="w-8 h-8 text-white" />,
            title: "Irrigation Systems",
            description: "Smart watering solutions for busy lifestyles. We install and maintain automated drip irrigation systems for indoor vertical gardens and outdoor planters.",
            color: "bg-sky-500"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5
            }
        }
    };

    return (
        <PageTransition>
            <div className="bg-white">
                {/* Hero Section */}
                <div className="relative bg-gray-900 text-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <img
                            src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=2000"
                            alt="Gardening services background"
                            className="w-full h-full object-cover opacity-40"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
                    </div>

                    <div className="relative z-10 max-w-7xl mx-auto text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6"
                        >
                            Professional Plant Services
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-10"
                        >
                            More than just a nursery. We bring expertise, design, and care directly to your home or business.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                        >
                            <Link
                                to="/contact"
                                className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-gray-900 bg-white hover:bg-gray-100 transition-colors shadow-lg"
                            >
                                Book a Consultation
                            </Link>
                        </motion.div>
                    </div>
                </div>

                {/* Services Grid */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Expertise</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Whether you need a full office redesign or just help repotting a monstera, our team of horticulturists is here to help.
                        </p>
                    </div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300 border border-gray-100 group"
                            >
                                <div className={`${service.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg transform group-hover:-translate-y-1 transition-transform duration-300`}>
                                    {service.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                                <p className="text-gray-600 mb-6 leading-relaxed">
                                    {service.description}
                                </p>
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center text-[var(--color-primary)] font-semibold hover:text-green-700 transition-colors group-hover:translate-x-1 duration-300"
                                >
                                    Learn more <ArrowRight className="ml-2 w-4 h-4" />
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* CTA Section */}
                <div className="bg-green-50 py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="bg-[var(--color-primary)] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row items-center">
                            <div className="md:w-1/2 p-12 text-white">
                                <h2 className="text-3xl font-bold mb-6">Ready to green your space?</h2>
                                <p className="text-green-100 text-lg mb-8">
                                    Schedule a 15-minute discovery call with one of our plant stylists. We'll discuss your needs, budget, and vision.
                                </p>
                                <Link
                                    to="/contact"
                                    className="inline-block bg-white text-[var(--color-primary)] px-8 py-3 rounded-xl font-bold hover:bg-green-50 transition-colors"
                                >
                                    Get in Touch
                                </Link>
                            </div>
                            <div className="md:w-1/2 h-64 md:h-auto relative">
                                <img
                                    src="https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&q=80&w=1000"
                                    alt="Interior plant design"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default Services;
