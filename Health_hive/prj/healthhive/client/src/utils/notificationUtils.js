import API from '../api'; // Ensure you're using the configured API instance

const VAPID_PUBLIC_KEY = process.env.REACT_APP_VAPID_PUBLIC_KEY;

if (!VAPID_PUBLIC_KEY) {
    console.error(
        'FATAL ERROR: REACT_APP_VAPID_PUBLIC_KEY is not defined in your .env file. Push notifications will not work.'
    );
}

function urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
        outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
}

export function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(reg => console.log('Service Worker registered.', reg))
            .catch(err => console.error('Service Worker registration failed:', err));
    }
}

export async function subscribeUserToPush() {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
        throw new Error('Push messaging is not supported');
    }
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();

    if (sub === null) {
        sub = await reg.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
        });
    }
    

    // --- THE FIX IS HERE ---
    // Remove the dynamic timezone calculation.
    // const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    // const offset = -new Date().getTimezoneOffset() / 60;
    
    // Hardcode the timezone to be IST (UTC+5.5).
    const timezoneIdentifier = 'UTC+5.5';
    // -----------------------

    // Pass both the subscription and the hardcoded timezone to the backend.
    // The API instance is imported from ../api which is the default export
    await API.post('/api/notifications/subscribe', { subscription: sub, timezone: timezoneIdentifier });
}
// utils/notificationScheduler.js
export const calculateReminderDate = (prescription) => {
    const { startDate, quantity, frequency } = prescription;
    if (!startDate || !quantity || !frequency) return null;

    const totalDays = Math.floor(quantity / frequency);
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + totalDays);

    const reminderDate = new Date(endDate);
    reminderDate.setDate(reminderDate.getDate() - 2);

    return reminderDate;
};
