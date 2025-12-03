const webpush = require('web-push');

// **ENHANCEMENT 1: Fail-Fast VAPID Key Validation**
// Ensure VAPID keys are present in the environment. If not, the application
// will exit with a clear error message instead of failing silently later.
if (!process.env.VAPID_PUBLIC_KEY || !process.env.VAPID_PRIVATE_KEY) {
    console.error('FATAL ERROR: VAPID_PUBLIC_KEY and VAPID_PRIVATE_KEY are not defined in your .env file.');
    process.exit(1);
}

// Configure web-push with VAPID keys
webpush.setVapidDetails(
    'mailto:anish11042006@gmail.com', // Replace with your contact email
    process.env.VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY
);

/**
 * Sends a push notification to a given subscription.
 * @param {object} subscription - The push subscription object from the user's browser.
 * @param {string} payload - The JSON stringified payload to send.
 * @returns {Promise<{success: boolean, expired: boolean}>} An object indicating if the push was successful
 * and if the subscription is expired (and should be deleted).
 */
exports.sendNotification = async (subscription, payload) => {
    try {
        await webpush.sendNotification(subscription, payload);
        // If the notification sends without error, it was successful.
        return { success: true, expired: false };
    } catch (error) {
        // **ENHANCEMENT 2: Specific Error Handling for Expired Subscriptions**
        // A 410 (Gone) or 404 (Not Found) status code means the subscription is permanently invalid.
        if (error.statusCode === 410 || error.statusCode === 404) {
            console.log('Subscription has expired or is no longer valid. Marking for deletion.');
            return { success: false, expired: true };
        } else {
            // For any other error (e.g., network issues, server errors from the push service),
            // we log it but do not mark the subscription as expired.
            console.error('Error sending notification:', error.message);
            return { success: false, expired: false };
        }
    }
};