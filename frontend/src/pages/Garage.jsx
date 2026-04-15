import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import carService from '../services/carService';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';

const Garage = () => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const data = await carService.getCars();
                setCars(data);
            } catch (error) {
                console.error('Error fetching cars', error);
            } finally {
                setLoading(false);
            }
        };
        fetchCars();
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                <div>
                    <h2 className="text-5xl font-serif font-bold text-white mb-2 underline decoration-primary-500/30 underline-offset-8">
                        THE <span className="text-primary-500">COLLECTION</span>
                    </h2>
                    <p className="text-gray-400 italic">Curated list of automotive history available for viewing.</p>
                </div>
                
                <div className="flex items-center space-x-4 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input 
                            type="text" 
                            placeholder="Search cars..." 
                            className="input-vintage w-full pl-10"
                        />
                    </div>
                    <button className="p-2 border border-vintage-gray rounded-md text-gray-400 hover:text-primary-500 transition-colors">
                        <SlidersHorizontal size={20} />
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="h-64 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary-500"></div>
                </div>
            ) : cars.length === 0 ? (
                <div className="text-center py-24 bg-vintage-dark/50 rounded-xl border border-dashed border-vintage-gray">
                    <p className="text-xl text-gray-500 font-serif italic">Our garage is currently empty. Check back soon for new additions.</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {cars.map((car, index) => (
                        <Link to={`/car/${car._id}`} key={car._id}>
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="card-vintage group cursor-pointer h-full"
                            >
                                <div className="relative h-64 overflow-hidden">
                                    <img 
                                        src={car.image} 
                                        alt={car.name} 
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                                    />
                                    <div className="absolute top-4 right-4 bg-primary-500 text-black px-3 py-1 font-bold rounded-sm text-sm">
                                        {car.year}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="text-xs text-primary-500 font-bold tracking-widest mb-1 uppercase">{car.brand}</div>
                                    <h3 className="text-2xl font-serif font-bold text-white mb-4 line-clamp-1">{car.name}</h3>
                                    <div className="flex justify-between items-center pt-4 border-t border-vintage-gray">
                                        <span className="text-xl font-bold text-primary-500">₹{car.price.toLocaleString('en-IN')}</span>
                                        <div className="text-sm font-bold text-white group-hover:text-primary-500 transition-colors flex items-center">
                                            BUY NOW <span className="ml-2">→</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Garage;
