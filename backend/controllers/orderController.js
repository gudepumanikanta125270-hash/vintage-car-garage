const Order = require('../models/Order');
const Car = require('../models/Car');

// @desc Create new order
// @route POST /api/orders
const addOrderItems = async (req, res) => {
    try {
        console.log('Order request received:', req.body);
        const { orderItems, totalPrice, buyerInfo } = req.body;

        if (!buyerInfo || !buyerInfo.name || !buyerInfo.phone || !buyerInfo.address) {
             res.status(400);
             throw new Error('Please provide all buyer details (Name, Phone, Address)');
        }

        if (orderItems && orderItems.length === 0) {
            res.status(400);
            throw new Error('No order items found');
        } else {
            if (!req.user) {
                res.status(401);
                throw new Error('User not found in request');
            }
            const order = new Order({
                orderItems,
                user: req.user._id,
                totalPrice,
                buyerInfo
            });

            const createdOrder = await order.save();

            // Decrease stock
            for (const item of orderItems) {
                const car = await Car.findById(item.car);
                if (car) {
                    car.countInStock = Math.max(0, car.countInStock - item.qty);
                    await car.save();
                }
            }

            console.log('Order created successfully:', createdOrder._id);
            res.status(201).json(createdOrder);
        }
    } catch (error) {
        console.error('Order Error:', error.message);
        const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
        res.status(statusCode).json({ message: error.message });
    }
};

// @desc Get order by ID
// @route GET /api/orders/:id
const getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate('user', 'name email');

        if (order) {
            res.json(order);
        } else {
            res.status(404).json({ message: 'Order not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Get logged in user orders
// @route GET /api/orders/myorders
const getMyOrders = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: 'Not authorized' });
        }
        const orders = await Order.find({ user: req.user._id });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Get all orders
// @route GET /api/orders
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({}).populate('user', 'id name');
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addOrderItems,
    getOrderById,
    getMyOrders,
    getOrders
};
