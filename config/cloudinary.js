const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.C_CLOUDNAME,
  api_key: process.env.C_APIKEY,
  api_secret: process.env.C_APISECRET
});

module.exports = cloudinary;