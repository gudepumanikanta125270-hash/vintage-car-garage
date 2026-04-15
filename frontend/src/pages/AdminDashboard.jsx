import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import carService from '../services/carService';
import orderService from '../services/orderService';
import { Plus, Trash2, Edit, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const [cars, setCars] = useState([]);
    const [orders, setOrders] = useState([]);
    const [activeTab, setActiveTab] = useState('cars'); // 'cars' or 'inquiries'
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        brand: '',
        year: '',
        price: '',
        image: '',
        category: 'Classic',
        description: '',
        countInStock: 1,
        engine: '',
        fuelType: ''
    });

    useEffect(() => {
        fetchCars();
    }, []);

    const fetchCars = async () => {
        const data = await carService.getCars();
        setCars(data);
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await carService.createCar(formData, user.token);
            setIsModalOpen(false);
            setFormData({ name: '', brand: '', year: '', price: '', image: '', category: 'Classic', description: '', countInStock: 1, engine: '', fuelType: '' });
            fetchCars();
        } catch (error) {
            alert('Error adding car');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to remove this car?')) {
            await carService.deleteCar(id, user.token);
            fetchCars();
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-4xl font-serif font-bold text-white mb-2">ADMIN PANEL</h1>
                    <div className="flex space-x-6 mt-4">
                        <button 
                            onClick={() => setActiveTab('cars')}
                            className={`pb-2 px-2 text-sm font-bold tracking-widest transition-all
                                ${activeTab === 'cars' ? 'text-primary-500 border-b-2 border-primary-500' : 'text-gray-500 hover:text-white'}`}
                        >
                            VEHICLE LISTINGS
                        </button>
                        <button 
                            onClick={() => setActiveTab('inquiries')}
                            className={`pb-2 px-2 text-sm font-bold tracking-widest transition-all
                                ${activeTab === 'inquiries' ? 'text-primary-500 border-b-2 border-primary-500' : 'text-gray-500 hover:text-white'}`}
                        >
                            CUSTOMER INQUIRIES ({orders.length})
                        </button>
                    </div>
                </div>
                {activeTab === 'cars' && (
                    <button 
                        onClick={() => { setFormData({ name: '', price: '', image: '', brand: '', category: 'Sports', countInStock: 1, description: '', year: 2024, engine: '', fuelType: 'Petrol' }); setIsModalOpen(true); }}
                        className="btn-vintage flex items-center space-x-2"
                    >
                        <Plus size={20} />
                        <span>ADD NEW CAR</span>
                    </button>
                )}
            </div>

            {activeTab === 'cars' ? (
                <div className="bg-vintage-dark border border-vintage-gray rounded-xl overflow-hidden shadow-2xl">
                    <table className="w-full text-left">
                        <thead className="bg-vintage-gray/50">
                            <tr>
                                <th className="p-6 text-xs font-bold tracking-widest text-gray-400 uppercase">MODEL</th>
                                <th className="p-6 text-xs font-bold tracking-widest text-gray-400 uppercase">BRAND</th>
                                <th className="p-6 text-xs font-bold tracking-widest text-gray-400 uppercase">YEAR</th>
                                <th className="p-6 text-xs font-bold tracking-widest text-gray-400 uppercase">PRICE (₹)</th>
                                <th className="p-6 text-xs font-bold tracking-widest text-gray-400 uppercase text-right">ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-vintage-gray/30">
                            {cars.map((car) => (
                                <tr key={car._id} className="hover:bg-vintage-gray/10 transition-colors">
                                    <td className="p-6 font-bold text-white">{car.name}</td>
                                    <td className="p-6 text-gray-400">{car.brand}</td>
                                    <td className="p-6 text-gray-400">{car.year}</td>
                                    <td className="p-6 text-primary-500 font-bold">₹{car.price.toLocaleString('en-IN')}</td>
                                    <td className="p-6 text-right">
                                        <div className="flex justify-end space-x-4">
                                            <button className="p-2 text-blue-500 hover:bg-blue-500/10 rounded-full transition-colors">
                                                <Edit size={18} />
                                            </button>
                                            <button onClick={() => handleDelete(car._id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-full transition-colors">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="bg-vintage-dark border border-vintage-gray rounded-xl overflow-hidden shadow-2xl">
                    <table className="w-full text-left">
                        <thead className="bg-green-900/10">
                            <tr>
                                <th className="p-6 text-xs font-bold tracking-widest text-gray-400 uppercase">DATE</th>
                                <th className="p-6 text-xs font-bold tracking-widest text-gray-400 uppercase">BUYER</th>
                                <th className="p-6 text-xs font-bold tracking-widest text-gray-400 uppercase">PHONE</th>
                                <th className="p-6 text-xs font-bold tracking-widest text-gray-400 uppercase">INTERESTED IN</th>
                                <th className="p-6 text-xs font-bold tracking-widest text-gray-400 uppercase text-right">PRICE (₹)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-vintage-gray/30">
                            {orders.map((order) => (
                                <tr key={order._id} className="hover:bg-vintage-gray/10 transition-colors">
                                    <td className="p-6 text-gray-400 text-xs">
                                        {new Date(order.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="p-6 font-bold text-white">
                                        {order.buyerInfo?.name}
                                        <div className="text-[10px] text-gray-500 font-normal uppercase">{order.buyerInfo?.email}</div>
                                    </td>
                                    <td className="p-6 text-gray-400">{order.buyerInfo?.phone}</td>
                                    <td className="p-6">
                                        <span className="text-white font-medium">{order.orderItems[0]?.name}</span>
                                    </td>
                                    <td className="p-6 text-primary-500 font-bold text-right">
                                        ₹{order.totalPrice.toLocaleString('en-IN')}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {orders.length === 0 && (
                        <div className="p-12 text-center text-gray-500 uppercase tracking-widest text-xs">
                            No inquiries received yet
                        </div>
                    )}
                </div>
            )}

            {/* Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative bg-vintage-dark w-full max-w-2xl p-8 rounded-2xl border border-vintage-gray shadow-2xl overflow-y-auto max-h-[90vh]"
                        >
                            <button 
                                onClick={() => setIsModalOpen(false)}
                                className="absolute top-6 right-6 text-gray-500 hover:text-white"
                            >
                                <X size={24} />
                            </button>
                            <h3 className="text-3xl font-serif font-bold text-white mb-8">ADD NEW <span className="text-primary-500">MASTERPIECE</span></h3>
                            
                            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
                                <div className="col-span-2">
                                    <label className="block text-xs font-bold text-gray-400 mb-2 uppercase">CAR NAME / MODEL</label>
                                    <input name="name" onChange={handleInputChange} value={formData.name} className="input-vintage w-full" required />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 mb-2 uppercase">BRAND</label>
                                    <input name="brand" onChange={handleInputChange} value={formData.brand} className="input-vintage w-full" required />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 mb-2 uppercase">YEAR</label>
                                    <input type="number" name="year" onChange={handleInputChange} value={formData.year} className="input-vintage w-full" required />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 mb-2 uppercase">PRICE (₹)</label>
                                    <input type="number" name="price" onChange={handleInputChange} value={formData.price} className="input-vintage w-full" required />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 mb-2 uppercase">IMAGE URL</label>
                                    <input name="image" onChange={handleInputChange} value={formData.image} className="input-vintage w-full" required />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 mb-2 uppercase">ENGINE</label>
                                    <input name="engine" onChange={handleInputChange} value={formData.engine} className="input-vintage w-full" required />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 mb-2 uppercase">FUEL TYPE</label>
                                    <input name="fuelType" onChange={handleInputChange} value={formData.fuelType} className="input-vintage w-full" required />
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-xs font-bold text-gray-400 mb-2 uppercase">DESCRIPTION</label>
                                    <textarea name="description" onChange={handleInputChange} value={formData.description} className="input-vintage w-full h-32 resize-none" required />
                                </div>
                                <button type="submit" className="col-span-2 btn-vintage py-3 mt-4">
                                    REGISTER CAR IN GARAGE
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminDashboard;
