const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: [true, 'Please add a product name'],
        trim: true
    },
    productCode: {
        type: String,
        required: [true, 'Please add a product code'],
        unique: true,
        trim: true
    },
    category: {
        type: String,
        trim: true
    },
    supplierName: {
        type: String,
        required: [true, 'Please add a supplier name'],
        trim: true
    },
    quantityInStock: {
        type: Number,
        required: true,
        min: [0, 'Quantity cannot be negative'],
        default: 0
    },
    reorderLevel: {
        type: Number,
        required: true,
        min: [1, 'Reorder level must be at least 1'],
        default: 10
    },
    unitPrice: {
        type: Number,
        required: true,
        min: [0.01, 'Price must be a positive value']
    },
    manufactureDate: {
        type: Date
    },
    productType: {
        type: String,
        enum: ['Perishable', 'Non-Perishable'],
        required: true
    },
    status: {
        type: String,
        enum: ['Available', 'Out of Stock'],
        default: 'Available'
    }
}, {
    timestamps: true // Automatically creates createdAt and updatedAt fields
});

module.exports = mongoose.model('Product', productSchema);
