import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Garage from './pages/Garage';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import CarDetails from './pages/CarDetails';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/garage" element={<Garage />} />
              <Route path="/car/:id" element={<CarDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </main>
          <footer className="bg-vintage-black border-t border-vintage-gray py-12 px-6">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
              <div className="font-serif font-bold text-white text-xl mb-4 md:mb-0">
                CLASSIC<span className="text-primary-500">GARAGE</span>
              </div>
              <p>&copy; 2026 CLASSIC GARAGE. ALL RIGHTS RESERVED.</p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-primary-500 transition-colors">INSTAGRAM</a>
                <a href="#" className="hover:text-primary-500 transition-colors">YOUTUBE</a>
                <a href="#" className="hover:text-primary-500 transition-colors">TWITTER</a>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
