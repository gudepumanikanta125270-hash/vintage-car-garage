const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Car = require('./models/Car');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const cars = [
    {
        name: 'Porsche 356 Speedster',
        image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=1000',
        brand: 'Porsche',
        category: 'Sports',
        description: 'The Porsche 356 was the first factory-built Porsche. The Speedster model is one of the most iconic and sought-after classic cars in history. Exceptional handling and timeless curves.',
        year: 1956,
        price: 25000000,
        countInStock: 2,
        engine: '1.6L Flat-4',
        fuelType: 'Petrol'
    },
    {
        name: 'Mercedes-Benz 300SL Gullwing',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000',
        brand: 'Mercedes-Benz',
        category: 'Luxury',
        description: 'Known for its distinctive gull-wing doors, the 300SL was the fastest production car of its time and is widely considered the first supercar. A true investment piece.',
        year: 1955,
        price: 85000000,
        countInStock: 1,
        engine: '3.0L Straight-6',
        fuelType: 'Petrol (Fuel Injected)'
    },
    {
        name: 'Jaguar E-Type',
        image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1000',
        brand: 'Jaguar',
        category: 'Sports',
        description: 'Described by Enzo Ferrari as the most beautiful car ever made. This Series 1 model features the original styling that redefined the 1960s automotive landscape.',
        year: 1961,
        price: 15000000,
        countInStock: 3,
        engine: '3.8L Inline-6',
        fuelType: 'Petrol'
    },
    {
        name: 'Shelby Cobra 427',
        image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1000',
        brand: 'Shelby',
        category: 'Muscle',
        description: 'The ultimate American muscle car. Created by Carroll Shelby, the 427 features a massive Ford V8 in a lightweight British chassis. Pure adrenaline.',
        year: 1965,
        price: 120000000,
        countInStock: 1,
        engine: '7.0L V8',
        fuelType: 'Petrol'
    },
    {
        name: 'Ferrari 250 GTO',
        image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=1000',
        brand: 'Ferrari',
        category: 'Sports',
        description: 'The holy grail of car collecting. Only 36 were ever produced. It represents the pinnacle of Ferrari front-engine development.',
        year: 1962,
        price: 3500000000,
        countInStock: 0,
        engine: '3.0L V12',
        fuelType: 'Petrol'
    },
    {
        name: 'Aston Martin DB5',
        image: 'https://images.unsplash.com/photo-1566008885218-90abf9200ddb?auto=format&fit=crop&q=80&w=1000',
        brand: 'Aston Martin',
        category: 'Luxury',
        description: 'The most famous car in the world. Forever associated with James Bond, the DB5 is the quintessence of British style and sophistication.',
        year: 1964,
        price: 65000000,
        countInStock: 1,
        engine: '4.0L Straight-6',
        fuelType: 'Petrol'
    }
];

const importData = async () => {
    try {
        await Car.deleteMany();
        await User.deleteMany();

        const adminUser = await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'password123',
            isAdmin: true
        });

        const sampleCars = cars.map(car => {
            return { ...car, user: adminUser._id };
        });

        await Car.insertMany(sampleCars);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    // skip delete logic to keep it simple
    process.exit();
} else {
    importData();
}
