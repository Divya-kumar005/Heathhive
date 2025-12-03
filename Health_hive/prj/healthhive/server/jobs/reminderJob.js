const cron = require('node-cron');
const Prescription = require('../models/Prescription');
const User = require('../models/Users');
const { sendNotification } = require('../utils/notificationService');

const getLocalTime = (offset) => {
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    return new Date(utc + (3600000 * offset));
};

const reminderJob = cron.schedule('* * * * *', async () => {
    console.log(`[${new Date().toISOString()}] Running master reminder check across all timezones...`);
    
    // --- THE FIX IS HERE ---
    // Modify the loop to include half-hour increments (0.5).
    // The range from -12 to +14 is 26 hours. We need 53 steps of 30 minutes to cover this.
    const timezoneOffsets = [...Array(53).keys()].map(i => (i * 0.5) - 12); 
    // This will generate: [-12, -11.5, -11, ..., 0, ..., 5, 5.5, 6, ..., 14]
    // -----------------------

    for (const offset of timezoneOffsets) {
        try {
            const localTime = getLocalTime(offset);
            const currentTime = `${String(localTime.getHours()).padStart(2, '0')}:${String(localTime.getMinutes()).padStart(2, '0')}`;
            // The identifier generation now correctly handles floats (e.g., "UTC+5.5").
            const timezoneIdentifier = `UTC${offset >= 0 ? '+' : ''}${offset}`;
            
            const usersInTimezone = await User.find({ timezone: timezoneIdentifier });
            if (usersInTimezone.length === 0) {
                continue;
            }
            const userIds = usersInTimezone.map(u => u._id);

            const prescriptions = await Prescription.find({
                userId: { $in: userIds },
                status: 'active',
                timings: currentTime,
                startDate: { $lte: localTime }
            }).populate('userId');
            
            if (prescriptions.length > 0) {
                console.log(`  [${timezoneIdentifier}] Found ${prescriptions.length} reminder(s) for local time ${currentTime}`);
            }

            for (const p of prescriptions) {
                try {
                    if (localTime > p.endDate) {
                        p.status = 'over';
                        await p.save();
                        console.log(`    -> Prescription ${p._id} marked as 'over'.`);
                        continue;
                    }

                    const user = p.userId;
                    if (user && user.pushSubscription) {
                        const payload = JSON.stringify({
                            title: 'Time for your medicine!',
                            body: `Take ${p.dosage} ${p.unit} of ${p.medicineName}.`
                        });

                        const result = await sendNotification(user.pushSubscription, payload);

                        if (result.success) {
                            console.log(`    -> Notification sent successfully to user ${user._id}`);
                        } else if (result.expired) {
                            console.log(`    -> Subscription for user ${user._id} is expired. Removing from DB.`);
                            user.pushSubscription = undefined;
                            await user.save();
                        }
                    }
                } catch (err) {
                     console.error(`    -> CRITICAL: Failed to process reminder for prescription ${p._id}:`, err.message);
                }
            }
        } catch (error) {
            console.error(`[${new Date().toISOString()}] FATAL ERROR in reminder job for offset ${offset}:`, error);
        }
    }
}, {
    scheduled: false,
    timezone: "UTC"
});

module.exports = reminderJob;