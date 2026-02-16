import {Model, DataTypes} from 'sequelize';
import {sequelize} from '../config/database.js';

class Restaurant extends Model {
}

Restaurant.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        name: {
            type: DataTypes.STRING(255),
            allowNull: false
        },

        description: {
            type: DataTypes.TEXT
        },

        cuisineType: {
            type: DataTypes.STRING(100)
        },

        address: {
            type: DataTypes.STRING(500),
            allowNull: false
        },

        latitude: {
            type: DataTypes.DECIMAL(10, 8),
            allowNull: false
        },

        longitude: {
            type: DataTypes.DECIMAL(11, 8),
            allowNull: false
        },

        rating: {
            type: DataTypes.FLOAT,
            defaultValue: 0
        },

        priceRange: {
            type: DataTypes.STRING(10)
        },

        phone: {
            type: DataTypes.STRING(20)
        }
    },
    {
        sequelize,
        modelName: 'Restaurant',
        tableName: 'restaurants',
        timestamps: true,
        underscored: true
    }
);

console.log(DataTypes.STRING);


export default Restaurant;
