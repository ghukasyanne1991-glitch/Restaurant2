import express from 'express';
import {authenticate} from '../middlewares/authMiddleware.js';
import {
    createRestaurant,
    getAllRestaurants,
    getNearbyRestaurants,
    getRestaurantById,
    updateRestaurant,
    deleteRestaurant
} from '../controllers/restaurantController.js';

const router = express.Router();

router.get('/', getAllRestaurants);
router.get('/nearby', getNearbyRestaurants);
router.get('/:id', getRestaurantById);

router.post('/', authenticate, createRestaurant);
router.put('/:id', authenticate, updateRestaurant);
router.delete('/:id', authenticate, deleteRestaurant);

export default router;
