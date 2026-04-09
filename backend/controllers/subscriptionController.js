const Subscription = require('../models/Subscription');

const getSubscriptions = async (req, res) => {
    try {
        const subscriptions = await Subscription.find({ userId: req.user.id }).sort({ nextBillingDate: 1 });
        res.json(subscriptions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createSubscription = async (req, res) => {
    try {
        const { name, price, billingCycle, nextBillingDate } = req.body;
        const subscription = await Subscription.create({
            userId: req.user.id,
            name,
            price,
            billingCycle,
            nextBillingDate
        });
        res.status(201).json(subscription);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateSubscription = async (req, res) => {
    try {
        const subscription = await Subscription.findById(req.params.id);
        
        if (!subscription || subscription.userId.toString() !== req.user.id) {
            return res.status(404).json({ message: 'Subscription not found' });
        }

        const updatedSubscription = await Subscription.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedSubscription);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteSubscription = async (req, res) => {
    try {
        const subscription = await Subscription.findById(req.params.id);
        
        if (!subscription || subscription.userId.toString() !== req.user.id) {
            return res.status(404).json({ message: 'Subscription not found' });
        }

        await subscription.deleteOne();
        res.json({ message: 'Subscription removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getSubscriptions, createSubscription, updateSubscription, deleteSubscription };
