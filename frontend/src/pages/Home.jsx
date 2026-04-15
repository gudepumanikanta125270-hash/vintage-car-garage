import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import heroImg from '../assets/hero.png';
import { ArrowRight, ShieldCheck, Timer, Award } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative h-[90vh] overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img 
                        src={heroImg} 
                        alt="Vintage Hero" 
                        className="w-full h-full object-cover scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-vintage-black via-vintage-black/60 to-transparent"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto h-full flex flex-col justify-center px-6">
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        className="max-w-2xl"
                    >
                        <h1 className="text-6xl md:text-8xl font-serif font-bold text-white leading-tight mb-6">
                            Timeless <br />
                            <span className="text-primary-500 italic">Masterpieces</span>
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 font-light italic">
                            Experience the soul of automotive history. Our curated collection brings 
                            the golden age of motoring back to life.
                        </p>
                        <Link to="/garage" className="btn-vintage inline-flex items-center space-x-2 text-lg px-8 py-4">
                            <span>EXPLORE COLLECTION</span>
                            <ArrowRight size={20} />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-vintage-dark">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12 text-center">
                    <motion.div 
                        whileHover={{ y: -10 }}
                        className="p-8 bg-vintage-gray/30 rounded-lg border border-vintage-gray"
                    >
                        <ShieldCheck className="mx-auto text-primary-500 w-12 h-12 mb-6" />
                        <h3 className="text-2xl font-serif font-bold mb-4">AUTHENTIC RESTORATION</h3>
                        <p className="text-gray-400">Every bolt and curve restored to its original glory using period-correct parts.</p>
                    </motion.div>
                    <motion.div 
                        whileHover={{ y: -10 }}
                        className="p-8 bg-vintage-gray/30 rounded-lg border border-vintage-gray"
                    >
                        <Timer className="mx-auto text-primary-500 w-12 h-12 mb-6" />
                        <h3 className="text-2xl font-serif font-bold mb-4">TIMELESS QUALITY</h3>
                        <p className="text-gray-400">Craftsmanship that has stood the test of time, now optimized for the modern era.</p>
                    </motion.div>
                    <motion.div 
                        whileHover={{ y: -10 }}
                        className="p-8 bg-vintage-gray/30 rounded-lg border border-vintage-gray"
                    >
                        <Award className="mx-auto text-primary-500 w-12 h-12 mb-6" />
                        <h3 className="text-2xl font-serif font-bold mb-4">CURATED SELECTION</h3>
                        <p className="text-gray-400">Only the most iconic and rare models from automotive history make it to our garage.</p>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
