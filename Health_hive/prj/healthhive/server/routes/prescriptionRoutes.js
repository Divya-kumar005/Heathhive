const express = require('express');
const router = express.Router();
const mongoose = require('mongoose'); // Required for ObjectID validation

// Import the controller functions
const { 
    getPrescriptions, 
    addPrescription, 
    updatePrescription, 
    deletePrescription, 
    restartPrescription,
    takeDose
} = require('../controllers/prescriptionController');

// --- Middleware ---

/**
 * @description Middleware to validate if the :id parameter is a valid MongoDB ObjectId.
 * This is crucial to prevent server crashes when an invalid ID is passed in a request.
 */
const checkObjectId = (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ success: false, message: 'Invalid ID format.' });
    }
    next(); // If the ID is valid, proceed to the next handler (the controller).
};


// --- Route Definitions ---

// Note: Authentication middleware is applied globally in `server.js` for `/api/prescriptions`.
// Therefore, all these routes are protected, and `req.user` is available.

// Routes for the base path: /api/prescriptions
router.route('/')
    .get(getPrescriptions)
    .post(addPrescription);

// Routes for a specific item, identified by its ID: /api/prescriptions/:id
// The `checkObjectId` middleware is applied here to validate `req.params.id`.
router.route('/:id')
    .put(checkObjectId, updatePrescription)
    .delete(checkObjectId, deletePrescription);
    
// Routes for custom actions on a specific item
router.post('/:id/restart', checkObjectId, restartPrescription);
router.post('/:id/taken', checkObjectId, takeDose);

module.exports = router;