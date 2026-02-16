import Restaurant from '../models/Restaurant.js';
import Product from '../models/Product.js';
import {
    createRestaurantSchema,
    updateRestaurantSchema,
    nearbyQuerySchema,
    getAllQuerySchema
} from '../validators/restaurantValidator.js';
import {Op, literal} from 'sequelize';


export const createRestaurant = async (req, res, next) => {
    try {
        const {error, value} = createRestaurantSchema.validate(req.body);
        if (error) return res.status(400).json({success: false, error: error.details});

        const restaurant = await Restaurant.create(value);
        res.status(201).json({success: true, data: restaurant});
    } catch (err) {
        next(err);
    }
};


export const getAllRestaurants = async (req, res, next) => {
    try {
        const {error, value} = getAllQuerySchema.validate(req.query);
        if (error) return res.status(400).json({success: false, error: error.details});

        const {page, limit, cuisineType, priceRange} = value;
        const where = {};
        if (cuisineType) where.cuisineType = cuisineType;
        if (priceRange) where.priceRange = priceRange;

        const restaurants = await Restaurant.findAndCountAll({
            where,
            offset: (page - 1) * limit,
            limit,
            include: [{model: Product, as: 'products'}]
        });

        res.json({success: true, data: restaurants.rows, total: restaurants.count});
    } catch (err) {
        next(err);
    }
};


export const getNearbyRestaurants = async (req, res, next) => {
    try {
        const {error, value} = nearbyQuerySchema.validate(req.query);
        if (error) return res.status(400).json({success: false, error: error.details});

        const {latitude, longitude, radius, cuisineType, minRating, limit} = value;

        const where = literal(`
            ST_Distance_Sphere(POINT(${longitude}, ${latitude}), location) <= ${radius}
        `);

        const restaurants = await Restaurant.findAll({
            where: {
                [Op.and]: [
                    where,
                    cuisineType ? {cuisineType} : {},
                    minRating ? {rating: {[Op.gte]: minRating}} : {}
                ]
            },
            order: literal(`ST_Distance_Sphere(POINT(${longitude}, ${latitude}), location)`),
            limit
        });

        res.json({success: true, data: restaurants});
    } catch (err) {
        next(err);
    }
};


export const getRestaurantById = async (req, res, next) => {
    try {
        const restaurant = await Restaurant.findByPk(req.params.id, {include: [{model: Product, as: 'products'}]});
        if (!restaurant) return res.status(404).json({success: false, error: 'Restaurant not found'});
        res.json({success: true, data: restaurant});
    } catch (err) {
        next(err);
    }
};


export const updateRestaurant = async (req, res, next) => {
    try {
        const {error, value} = updateRestaurantSchema.validate(req.body);
        if (error) return res.status(400).json({success: false, error: error.details});

        const restaurant = await Restaurant.findByPk(req.params.id);
        if (!restaurant) return res.status(404).json({success: false, error: 'Restaurant not found'});

        await restaurant.update(value);
        res.json({success: true, data: restaurant});
    } catch (err) {
        next(err);
    }
};


export const deleteRestaurant = async (req, res, next) => {
    try {
        const restaurant = await Restaurant.findByPk(req.params.id);
        if (!restaurant) return res.status(404).json({success: false, error: 'Restaurant not found'});

        await restaurant.destroy();
        res.json({success: true, message: 'Restaurant deleted'});
    } catch (err) {
        next(err);
    }
};
