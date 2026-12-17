const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        
    },
    name: {
        type:String,
    },
    username: {
        type: String,
    },
    password: {
        type: String,
        required: true
    },

    gender: {
        type: String,
        enum: ['male', 'female', 'other']
    },

    phone: {
        type:String
    },

    hidePhone: {
        type: Boolean,
    default: false
    },
profileImage: {
    type: String,
    dafault: ''
},
savedListings: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Posts'
}
],
    isVerified: {
        type: Boolean,
        default: false
    },
    otp: {
        type: String
    },
    otpExpiresAt: {
        type: Date
    }
    
}, {
    timestamps: true
});

const userModel = mongoose.model('Users', userSchema)

module.exports = userModel