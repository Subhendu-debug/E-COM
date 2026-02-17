import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true }, // 'clothing', 'veg', 'electronics', 'gaming'
    subCategory: { type: String } // Optional, e.g., 't-shirt', 'fruits'
});

const Product = mongoose.model('Product', productSchema);

export default Product;
