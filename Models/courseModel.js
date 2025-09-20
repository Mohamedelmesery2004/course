const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true,"the title is required"],
    },
    price: {
        type: Number,   
        required: [true,"the price is required"],
    },
});

const courses = mongoose.model('Course', courseSchema);

module.exports = courses;
