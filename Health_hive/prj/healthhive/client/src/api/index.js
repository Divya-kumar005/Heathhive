// client/src/api/index.js  (CORRECTED - Interceptor Removed)

import axios from 'axios';

// Create a new Axios instance. It no longer knows about Redux.
const API = axios.create({ 
    baseURL: process.env.REACT_APP_API_URL,
    withCredentials: true 
});

// We are no longer defining the interceptor here.

// Prescription API calls
export const fetchPrescriptions = () => API.get('/api/prescriptions');
export const createPrescription = (newPrescription) => API.post('/api/prescriptions', newPrescription);
export const updatePrescription = (id, updatedPrescription) => API.put(`/api/prescriptions/${id}`, updatedPrescription);
export const deletePrescription = (id) => API.delete(`/api/prescriptions/${id}`);
export const restartPrescription = (id) => API.post(`/api/prescriptions/${id}/restart`);
export const takeDose = (id) => API.post(`/api/prescriptions/${id}/taken`);

// Notification API calls
export const saveSubscription = (subscription, timezone) => API.post('/api/notifications/subscribe', { subscription, timezone });

// We MUST export the API instance itself so we can configure it elsewhere.
export default API; 