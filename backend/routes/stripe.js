const express = require('express');
const router = express.Router();
const Stripe = require('stripe');
const { protect } = require('../middleware/authMiddleware');

const stripe = Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock_stripe_key_123');

router.post('/create-checkout-session', protect, async (req, res) => {
    try {
        const { name, price } = req.body;
        const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: { name: name || 'Mock Subscription' },
                        unit_amount: Math.round(price * 100),
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: `${frontendUrl}?success=true`,
            cancel_url: `${frontendUrl}?canceled=true`,
        });

        res.json({ url: session.url });
    } catch (error) {
        console.error("Stripe Error (ignored in mock):", error.message);
        res.json({ url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}?success=true&mock=true` });
    }
});

module.exports = router;
