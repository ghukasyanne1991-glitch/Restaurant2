import Restaurant from '../models/Restaurant.js';

const seedRestaurants = async () => {
    await Restaurant.bulkCreate([
        {
            name: 'Pizza Paradise',
            description: 'Best pizza in town',
            cuisineType: 'Italian',
            address: '123 Main St',
            latitude: 40.7128,
            longitude: -74.0060,
            rating: 4.5,
            priceRange: '$$',
            phone: '555-1234'
        },
        {
            name: 'Sushi World',
            description: 'Fresh sushi and sashimi',
            cuisineType: 'Japanese',
            address: '456 Market St',
            latitude: 40.7138,
            longitude: -74.0050,
            rating: 4.7,
            priceRange: '$$$',
            phone: '555-5678'
        }
    ]);

    console.log('Restaurants seeded successfully');
};

export default seedRestaurants;
