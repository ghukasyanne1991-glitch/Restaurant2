import {sequelize} from '../config/database.js';
import Product from './Product.js';
import Restaurant from './Restaurant.js';
import User from './User.js';


Restaurant.hasMany(Product, {foreignKey: 'restaurantId', as: 'products'});
Product.belongsTo(Restaurant, {foreignKey: 'restaurantId', as: 'restaurant'});

export {
    sequelize,
    Product,
    Restaurant,
    User
};
