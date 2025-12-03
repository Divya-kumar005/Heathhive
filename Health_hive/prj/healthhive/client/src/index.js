// client/src/index.js (CORRECTED - More Robust Interceptor)

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { store } from './redux/store';
import { Provider } from 'react-redux';
import { registerServiceWorker } from './utils/notificationUtils';

// Import the API instance and the logout action
import API from './api/index.js'; 
import { logout } from './redux/authSlice';

// Add the interceptor to the exported API instance.
API.interceptors.response.use(
    // If the response is successful, just return it
    (res) => res,
    // If there's an error in the response
    (err) => {
        // ** THE FIX IS HERE **
        // Check if the error has a response and if the status is 401
        if (err.response && err.response.status === 401) {
            console.log('Caught 401 Error. Logging out user.');
            // Dispatch the logout action to clear user state and local storage
            store.dispatch(logout());
            // Force a redirect to the login page for a clean state
            window.location.href = '/login'; 
        }
        // For all other errors, just pass them along
        return Promise.reject(err);
    }
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);

registerServiceWorker();