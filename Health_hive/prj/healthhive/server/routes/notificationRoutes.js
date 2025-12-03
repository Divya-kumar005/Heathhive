const express = require('express');
const router = express.Router();
const User = require('../models/Users');

// @desc    Save push subscription and timezone for a user
// @route   POST /api/notifications/subscribe
router.post('/subscribe', async (req, res) => {
    try {
        const { subscription, timezone } = req.body;
        const userId = req.user.id;

        // **ENHANCEMENT 1: Input Validation**
        // Ensure the subscription object is valid before proceeding.
        if (!subscription || !subscription.endpoint) {
            return res.status(400).json({
                success: false,
                message: 'Invalid subscription object provided.',
            });
        }
        
        // **ENHANCEMENT 2: Atomic Update and User Verification**
        // Update the user and verify they exist in one step.
        const updatedUser = await User.findByIdAndUpdate(
            userId, 
            { 
                $set: { 
                    pushSubscription: subscription,
                    // Only set the timezone if it's provided
                    ...(timezone && { timezone: timezone }) 
                } 
            },
            { new: true } // 'new: true' returns the updated document
        );

        // If updatedUser is null, the user with the given ID was not found.
        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: 'User not found. Could not save subscription.',
            });
        }
        
        console.log(`Subscription and timezone ('${timezone}') saved for user ${userId}`);
        res.status(200).json({ success: true, message: 'Subscription saved successfully.' });

    } catch (error) {
        console.error('Error saving subscription:', error);
        res.status(500).json({ success: false, message: 'Failed to save subscription due to a server error.' });
    }
});

module.exports = router;