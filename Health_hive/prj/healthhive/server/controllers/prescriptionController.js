const Prescription = require('../models/Prescription');
const mongoose = require('mongoose');

/**
 * Checks for Mongoose validation errors and returns a 400 response.
 * @param {Error} err - The error object.
 * @param {Response} res - The Express response object.
 * @returns {boolean} - True if a validation error was handled, otherwise false.
 */
const handleValidationError = (err, res) => {
    if (err.name === 'ValidationError') {
        // Collect all validation error messages
        const messages = Object.values(err.errors).map(val => val.message);
        res.status(400).json({
            message: 'Invalid data provided',
            errors: messages,
        });
        return true;
    }
    return false;
};

// @desc    Get all prescriptions for a user and update their status
// @route   GET /api/prescriptions
exports.getPrescriptions = async (req, res) => {
    try {
        const prescriptions = await Prescription.find({ userId: req.user.id }).sort({ createdAt: -1 });

        // CRITICAL FIX: Use Promise.all to handle multiple async operations correctly.
        // The original forEach would not wait for p.save() to complete before sending the response.
        const updatePromises = prescriptions.map(async (p) => {
            const endDate = new Date(p.startDate);
            endDate.setDate(endDate.getDate() + p.durationDays);
            
            // If the prescription period is over and it's still marked as 'active', update it.
            if (new Date() > endDate && p.status === 'active') {
                p.status = 'over';
                return p.save(); // Return the promise
            }
            return Promise.resolve(); // Return a resolved promise if no update is needed
        });

        // Wait for all potential updates to finish
        await Promise.all(updatePromises);

        res.json(prescriptions);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Add a new prescription
// @route   POST /api/prescriptions
exports.addPrescription = async (req, res) => {
    try {
        const newPrescription = new Prescription({
            ...req.body,
            userId: req.user.id,
            status: 'active',
        });
        const prescription = await newPrescription.save();
        res.status(201).json(prescription);
    } catch (err) {
        console.error('VALIDATION ERROR:', err);
        // IMPROVEMENT: Handle specific validation errors
        if (handleValidationError(err, res)) return;
        
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Update a prescription
// @route   PUT /api/prescriptions/:id
exports.updatePrescription = async (req, res) => {
    try {
        const prescription = await Prescription.findById(req.params.id);
        if (!prescription) return res.status(404).json({ message: 'Prescription not found' });
        if (prescription.userId.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }
        
        const updatedPrescription = await Prescription.findByIdAndUpdate(
            req.params.id, 
            { $set: req.body }, 
            { new: true, runValidators: true } // runValidators ensures updates adhere to schema rules
        );
        res.json(updatedPrescription);
    } catch (err) {
        // IMPROVEMENT: Handle specific validation errors on update
        if (handleValidationError(err, res)) return;

        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Delete a prescription
// @route   DELETE /api/prescriptions/:id
exports.deletePrescription = async (req, res) => {
    try {
        const prescription = await Prescription.findById(req.params.id);
        if (!prescription) return res.status(404).json({ message: 'Prescription not found' });
        if (prescription.userId.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        // IMPROVEMENT: Use the modern findByIdAndDelete method
        await Prescription.findByIdAndDelete(req.params.id);
        res.json({ message: 'Prescription removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};


// @desc    Restart a completed prescription
// @route   POST /api/prescriptions/:id/restart
exports.restartPrescription = async (req, res) => {
    try {
        const oldPrescription = await Prescription.findById(req.params.id);
        if (!oldPrescription) return res.status(404).json({ message: 'Prescription not found' });
        if (oldPrescription.userId.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        // IMPROVEMENT: Explicitly mark the old prescription as 'over' to avoid duplicates
        if (oldPrescription.status !== 'over') {
            oldPrescription.status = 'over';
            await oldPrescription.save();
        }

        // Create a new prescription based on the old one's data
        const newPrescription = new Prescription({
            userId: oldPrescription.userId,
            medicineName: oldPrescription.medicineName,
            type: oldPrescription.type,
            dosage: oldPrescription.dosage,
            unit: oldPrescription.unit,
            timings: oldPrescription.timings,
            durationDays: oldPrescription.durationDays,
            remainingStock: oldPrescription.remainingStock, // User can adjust this on the client before sending
            startDate: new Date(), // Restart from today
            status: 'active',
        });

        const savedPrescription = await newPrescription.save();
        res.status(201).json(savedPrescription);
    } catch (err) {
        if (handleValidationError(err, res)) return;
        
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Decrement stock when a dose is taken
// @route   POST /api/prescriptions/:id/taken
exports.takeDose = async (req, res) => {
    try {
        const prescription = await Prescription.findById(req.params.id);
        if (!prescription) return res.status(404).json({ message: 'Prescription not found' });
        if (prescription.userId.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        // IMPROVEMENT: Handle the edge case where stock is already zero.
        if (prescription.remainingStock <= 0) {
            return res.status(400).json({ ...prescription.toObject(), message: 'Out of stock, cannot take dose.' });
        }

        prescription.remainingStock = Math.max(0, prescription.remainingStock - prescription.dosage);
        await prescription.save();
        
        res.json(prescription);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};