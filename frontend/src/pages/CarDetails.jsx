import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import carService from '../services/carService';
import orderService from '../services/orderService';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Info, Fuel, Settings2 } from 'lucide-react';

const CarDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [car, setCar] = useState(null);
    const [loading, setLoading] = useState(true);
    const [buying, setBuying] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [buyerDetails, setBuyerDetails] = useState({
        name: '',
        phone: '',
        email: '',
        address: ''
    });

    useEffect(() => {
        const fetchCar = async () => {
            try {
                const data = await carService.getCarById(id);
                setCar(data);
                if (user) {
                    setBuyerDetails(prev => ({ ...prev, name: user.name, email: user.email }));
                }
            } catch (error) {
                console.error('Error fetching car details', error);
            } finally {
                setLoading(false);
            }
        };
        fetchCar();
    }, [id, user]);

    const handleDetailsChange = (e) => {
        setBuyerDetails({ ...buyerDetails, [e.target.name]: e.target.value });
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setBuying(true);
        try {
            const orderData = {
                orderItems: [{
                    name: car.name,
                    qty: 1,
                    image: car.image,
                    price: car.price,
                    car: car._id
                }],
                totalPrice: car.price,
                buyerInfo: buyerDetails
            };

            await orderService.createOrder(orderData, user.token);
            alert('Your request has been received! Manager will contact you for the further process.');
            setCar({ ...car, countInStock: car.countInStock - 1 });
            setShowForm(false);
        } catch (error) {
            alert(error.response?.data?.message || 'Error processing request');
        } finally {
            setBuying(false);
        }
    };

    const handleBuyNow = () => {
        if (!user) {
            alert('Please login to continue with the purchase');
            navigate('/login');
            return;
        }
        setShowForm(true);
    };

    if (loading) return (
        <div className="h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary-500"></div>
        </div>
    );

    if (!car) return (
        <div className="h-screen flex flex-col items-center justify-center space-y-4">
            <h2 className="text-3xl font-serif">Car Not Found</h2>
            <Link to="/garage" className="btn-vintage">BACK TO GARAGE</Link>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <Link to="/garage" className="inline-flex items-center space-x-2 text-gray-400 hover:text-primary-500 mb-8 transition-colors">
                <ArrowLeft size={18} />
                <span>BACK TO COLLECTION</span>
            </Link>

            <div className="grid lg:grid-cols-2 gap-16">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                >
                    <div className="relative aspect-video rounded-2xl overflow-hidden border border-vintage-gray">
                        <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
                        <div className="absolute top-6 left-6 bg-primary-500 text-black px-4 py-1 font-bold rounded-sm shadow-xl">
                            {car.year}
                        </div>
                    </div>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col"
                >
                    <div className="mb-8">
                        <span className="text-primary-500 font-bold tracking-[0.2em] text-sm uppercase">{car.brand}</span>
                        <h1 className="text-5xl font-serif font-bold text-white mt-2">{car.name}</h1>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="bg-vintage-gray/30 p-4 rounded-lg flex items-center space-x-3 border border-vintage-gray">
                            <Settings2 className="text-primary-500" />
                            <div>
                                <p className="text-xs text-gray-500 uppercase font-bold">Engine</p>
                                <p className="text-white font-medium">{car.engine || 'N/A'}</p>
                            </div>
                        </div>
                        <div className="bg-vintage-gray/30 p-4 rounded-lg flex items-center space-x-3 border border-vintage-gray">
                            <Fuel className="text-primary-500" />
                            <div>
                                <p className="text-xs text-gray-500 uppercase font-bold">Fuel Type</p>
                                <p className="text-white font-medium">{car.fuelType || 'Petrol'}</p>
                            </div>
                        </div>
                    </div>

                    <div className="prose prose-invert max-w-none text-gray-400 mb-8">
                        <h3 className="text-white font-serif text-xl border-b border-vintage-gray pb-2 mb-4 flex items-center">
                            <Info size={18} className="mr-2 text-primary-500" />
                            DESCRIPTION
                        </h3>
                        <p className="italic leading-relaxed">
                            {car.description}
                        </p>
                    </div>

                    <div className="mt-auto bg-vintage-dark p-8 rounded-xl border border-primary-500/20 shadow-inner">
                        <div className="flex justify-between items-end mb-6">
                            <div>
                                <p className="text-gray-500 text-sm font-bold uppercase mb-1">Asking Price</p>
                                <p className="text-4xl font-bold text-primary-500">₹{car.price.toLocaleString('en-IN')}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-bold uppercase mb-1 flex items-center justify-end">
                                    <span className={`w-2 h-2 rounded-full mr-2 ${car.countInStock > 0 ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></span>
                                    {car.countInStock > 0 ? 'AVAILABLE' : 'SOLD OUT'}
                                </p>
                                <p className="text-gray-500 text-xs">Excl. Shipping & Taxes</p>
                            </div>
                        </div>

                        <button 
                            onClick={handleBuyNow}
                            disabled={car.countInStock === 0 || buying}
                            className={`w-full py-4 text-lg font-bold transition-all rounded-md shadow-lg
                                ${car.countInStock > 0 && !buying
                                    ? 'bg-primary-500 text-black hover:bg-primary-600 active:scale-[0.98]' 
                                    : 'bg-gray-800 text-gray-500 cursor-not-allowed'}`}
                        >
                            {buying ? 'PROCESSING...' : car.countInStock > 0 ? 'BUY NOW' : 'OUT OF STOCK'}
                        </button>
                        
                        <div className="mt-4 flex items-center justify-center space-x-6 text-[10px] text-gray-500 tracking-widest font-bold uppercase">
                            <span className="flex items-center"><CheckCircle2 size={12} className="mr-1 text-green-500" /> VERIFIED HISTORY</span>
                            <span className="flex items-center"><CheckCircle2 size={12} className="mr-1 text-green-500" /> WORLDWIDE SHIPPING</span>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Buying Form Modal */}
            {showForm && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 bg-black/90 backdrop-blur-md"
                        onClick={() => setShowForm(false)}
                    />
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="relative bg-vintage-dark w-full max-w-lg p-8 rounded-2xl border border-primary-500/30 shadow-2xl"
                    >
                        <h3 className="text-3xl font-serif font-bold text-white mb-2">COMPLETE YOUR <span className="text-primary-500">REQUEST</span></h3>
                        <p className="text-gray-400 text-sm mb-6 uppercase tracking-wider">Please provide your details for the finalized process</p>
                        
                        <form onSubmit={handleFormSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 mb-1 uppercase">Full Name</label>
                                <input name="name" onChange={handleDetailsChange} value={buyerDetails.name} className="input-vintage w-full" required />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 mb-1 uppercase">Phone Number</label>
                                <input type="tel" name="phone" onChange={handleDetailsChange} value={buyerDetails.phone} className="input-vintage w-full" required placeholder="+91 XXXXX XXXXX" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 mb-1 uppercase">Email Address</label>
                                <input type="email" name="email" onChange={handleDetailsChange} value={buyerDetails.email} className="input-vintage w-full" required />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 mb-1 uppercase">Delivery Address</label>
                                <textarea name="address" onChange={handleDetailsChange} value={buyerDetails.address} className="input-vintage w-full h-24 resize-none" required />
                            </div>
                            
                            <div className="pt-4 flex space-x-4">
                                <button 
                                    type="button" 
                                    onClick={() => setShowForm(false)}
                                    className="flex-1 py-3 border border-vintage-gray text-gray-400 hover:text-white transition-colors font-bold rounded"
                                >
                                    CANCEL
                                </button>
                                <button 
                                    type="submit" 
                                    disabled={buying}
                                    className="flex-[2] btn-vintage py-3 font-bold"
                                >
                                    {buying ? 'SUBMITTING...' : 'CONFIRM REQUEST'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default CarDetails;
