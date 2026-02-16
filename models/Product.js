import {Model, DataTypes} from 'sequelize';
import {sequelize} from '../config/database.js';

class Product extends Model {
}

Product.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        restaurantId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        name: {
            type: DataTypes.STRING(255),
            allowNull: false,
            validate: {len: [2, 255]}
        },
        description: {type: DataTypes.TEXT},
        price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            validate: {min: 0}
        },
        category: {type: DataTypes.STRING(100)},
        isAvailable: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true
        }
    },
    {
        sequelize,
        modelName: 'Product',
        tableName: 'products',
        timestamps: true,
        underscored: true
    }
);

export default Product;
