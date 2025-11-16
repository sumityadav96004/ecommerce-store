const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const products = [
      { name: 'Laptop', price: 999, description: 'High-performance laptop', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300' },
      { name: 'Phone', price: 599, description: 'Smartphone', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300' },
      { name: 'Headphones', price: 199, description: 'Noise-cancelling headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300' }
    ];

    await Product.insertMany(products);
    console.log('Sample products added');
  } catch (err) {
    console.error('Error seeding products:', err);
  } finally {
    mongoose.disconnect();
  }
};

seedProducts();
