
const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({

    description: {
        type: String,
        required: true,
        trim: true
    },

    type: {
        type: String,
        enum: ['income', 'expense'],
        required: true
    },

    category: {
        type: String,
        required: true,
        trim: true
    },

    amount: {
        type: Number,
        required: true,
        min: 0.01
    },

    date: {
        type: Date,
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    'Transaction',
    transactionSchema
);
