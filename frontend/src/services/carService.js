import axios from 'axios';

const API_URL = 'http://localhost:5880/api/cars';

const getCars = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

const getCarById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

const createCar = async (carData, token) => {
    const config = {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        }
    };
    const response = await axios.post(API_URL, carData, config);
    return response.data;
};

const updateCar = async (id, carData, token) => {
    const config = {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        }
    };
    const response = await axios.put(`${API_URL}/${id}`, carData, config);
    return response.data;
};

const deleteCar = async (id, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
    const response = await axios.delete(`${API_URL}/${id}`, config);
    return response.data;
};

export default {
    getCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar
};
