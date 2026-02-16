import {Model, DataTypes} from 'sequelize';
import {sequelize} from '../config/database.js';
import bcrypt from 'bcryptjs';

class User extends Model {
    async comparePassword(plainPassword) {
        return bcrypt.compare(plainPassword, this.password);
    }
}

User.init(
    {
        id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
        username: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true,
            validate: {len: [3, 100]}
        },
        email: {
            type: DataTypes.STRING(255),
            allowNull: false,
            unique: true,
            validate: {isEmail: true}
        },
        password: {
            type: DataTypes.STRING(255),
            allowNull: false,
            validate: {len: [6, 255]}
        }
    },
    {
        sequelize,
        modelName: 'User',
        tableName: 'users',
        timestamps: true,
        underscored: true,
        hooks: {
            beforeCreate: async (user) => {
                const salt = await bcrypt.genSalt(10);
                user.password = await bcrypt.hash(user.password, salt);
            }
        }
    }
);

export default User;
