import Joi from 'joi';

export const createRestaurantSchema = Joi.object({
    name: Joi.string().min(3).max(255).required(),
    description: Joi.string().allow(''),
    cuisineType: Joi.string().max(100),
    address: Joi.string().required(),
    latitude: Joi.number().min(-90).max(90).required(),
    longitude: Joi.number().min(-180).max(180).required(),
    rating: Joi.number().min(0).max(5),
    priceRange: Joi.string().valid('$','$$','$$$','$$$$'),
    phone: Joi.string().max(20),
    isOpen: Joi.boolean()
});

export const updateRestaurantSchema = createRestaurantSchema.fork(Object.keys(createRestaurantSchema.describe().keys),
    (schema) => schema.optional());

export const nearbyQuerySchema = Joi.object({
    latitude: Joi.number().min(-90).max(90).required(),
    longitude: Joi.number().min(-180).max(180).required(),
    radius: Joi.number().min(1).max(50000).default(5000),
    limit: Joi.number().integer().min(1).max(100).default(10),
    cuisineType: Joi.string(),
    minRating: Joi.number().min(0).max(5)
});

export const getAllQuerySchema = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    cuisineType: Joi.string(),
    priceRange: Joi.string().valid('$','$$','$$$','$$$$')
});
