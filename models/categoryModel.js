const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
     isActive: {
        type: Boolean,
        default: true
    },
    image: {
    fileUrl: {
         type: String
         },
    fileId: {
         type: String 
        },
  },
}, {
    timestamps: true
});

const categoryModel = mongoose.model('Categories', categorySchema)

module.exports = categoryModel