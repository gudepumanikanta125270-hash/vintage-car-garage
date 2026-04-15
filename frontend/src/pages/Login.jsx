import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate('/');
        } catch (error) {
            alert('Invalid credentials');
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-6">
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md w-full bg-vintage-dark p-10 rounded-xl border border-vintage-gray shadow-2xl"
            >
                <h2 className="text-4xl font-serif font-bold text-center mb-8 text-white tracking-tight">
                    WELCOME <span className="text-primary-500">BACK</span>
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">EMAIL ADDRESS</label>
                        <input 
                            type="email" 
                            className="input-vintage w-full"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">PASSWORD</label>
                        <input 
                            type="password" 
                            className="input-vintage w-full"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn-vintage w-full py-3 mt-4">
                        SIGN IN
                    </button>
                </form>

                <p className="mt-8 text-center text-gray-400 text-sm">
                    New to the garage? <Link to="/register" className="text-primary-500 hover:underline">REGISTER NOW</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Login;
