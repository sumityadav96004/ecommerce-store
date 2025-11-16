const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const deleteProductsWithoutImages = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const result = await Product.deleteMany({ $or: [{ image: null }, { image: '' }] });
    console.log(`${result.deletedCount} products without images deleted`);
  } catch (err) {
    console.error('Error deleting products:', err);
  } finally {
    mongoose.disconnect();
  }
};

deleteProductsWithoutImages();
