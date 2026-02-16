import { Sequelize } from 'sequelize';
import 'dotenv/config';
import path from "path";
import fs from "fs/promises";


const caFilePath = path.resolve('./clients/certificates/ca.pem');
const {DB_HOST, DB_NAME, DB_USER, DB_PASSWORD, DB_PORT} = process.env;

export const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
    host: DB_HOST,
    port: DB_PORT,
    dialect: 'mysql',
    dialectOptions: {
        ssl: {
            ca: await fs.readFile(caFilePath),
            rejectUnauthorized: true,
        },
    },
    logging: false,
});


export const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
        process.exit(1);
    }
};
