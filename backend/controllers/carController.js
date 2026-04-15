const Car = require('../models/Car');

// @desc Fetch all cars
// @route GET /api/cars
const getCars = async (req, res) => {
    try {
        const cars = await Car.find({});
        res.json(cars);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Fetch single car
// @route GET /api/cars/:id
const getCarById = async (req, res) => {
    try {
        const car = await Car.findById(req.params.id);
        if (car) {
            res.json(car);
        } else {
            res.status(404).json({ message: 'Car not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Create a car
// @route POST /api/cars
const createCar = async (req, res) => {
    try {
        const { name, price, image, brand, category, countInStock, description, year, engine, fuelType } = req.body;

        const car = new Car({
            name,
            price,
            user: req.user._id,
            image,
            brand,
            category,
            countInStock,
            year,
            description,
            engine,
            fuelType
        });

        const createdCar = await car.save();
        res.status(201).json(createdCar);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc Update a car
// @route PUT /api/cars/:id
const updateCar = async (req, res) => {
    try {
        const { name, price, description, image, brand, category, countInStock, year, engine, fuelType } = req.body;

        const car = await Car.findById(req.params.id);

        if (car) {
            car.name = name || car.name;
            car.price = price || car.price;
            car.description = description || car.description;
            car.image = image || car.image;
            car.brand = brand || car.brand;
            car.category = category || car.category;
            car.countInStock = countInStock || car.countInStock;
            car.year = year || car.year;
            car.engine = engine || car.engine;
            car.fuelType = fuelType || car.fuelType;

            const updatedCar = await car.save();
            res.json(updatedCar);
        } else {
            res.status(404).json({ message: 'Car not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc Delete a car
// @route DELETE /api/cars/:id
const deleteCar = async (req, res) => {
    try {
        const car = await Car.findById(req.params.id);

        if (car) {
            await car.deleteOne();
            res.json({ message: 'Car removed' });
        } else {
            res.status(404).json({ message: 'Car not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar
};
