const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const checkProductsWithoutImages = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const products = await Product.find({ $or: [{ image: null }, { image: '' }, { image: { $exists: false } }] });
    console.log('Products without images:', products.length);
    products.forEach(p => console.log(p.name));
  } catch (err) {
    console.error('Error checking products:', err);
  } finally {
    mongoose.disconnect();
  }
};

checkProductsWithoutImages();
