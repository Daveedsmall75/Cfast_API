const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true

    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Categories',
        required: true
    },
    images: [{
        imageUrl: {
            type: String,
            required: true
        },
        imageId: {
            type: String
        }
    }],
    location: {
        type: String,
        required: true
    },
    sellerId: {
        type: mongoose.Schema.Type.ObjectId,
        ref: 'Users',
        required: true
    },
    status: {
        type: String,
        enum: ['Pending', 'Active', 'Expired'],
        default: 'Pending'
    }

}, {
    timestamps: true
})

const postModel = mongoose.model('Posts', postSchema)

module.exports = postModel