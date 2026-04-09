const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    billingCycle: { type: String, enum: ['monthly', 'yearly'], default: 'monthly' },
    nextBillingDate: { type: Date, required: true },
    status: { type: String, enum: ['active', 'cancelled'], default: 'active' }
}, {
    timestamps: true
});

module.exports = mongoose.model('Subscription', subscriptionSchema);
