const mongoose = require('mongoose');

const PrescriptionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User ID is required.'],
    },
    medicineName: {
        type: String,
        required: [true, 'Medicine name is required.'],
        trim: true,
        minlength: [2, 'Medicine name must be at least 2 characters long.'],
    },
    type: {
        type: String,
        enum: ['tablet', 'tonic'],
        required: [true, 'Prescription type is required.'],
    },
    dosage: {
        type: Number,
        required: [true, 'Dosage is required.'],
        min: [0.1, 'Dosage must be a positive number.'],
    },
    // The `unit` field is now automatically set by the pre-save hook below.
    // The client no longer needs to send this.
    unit: {
        type: String,
        enum: ['qty', 'ml'],
        required: true,
    },
    timings: {
        type: [String], // e.g., ["09:00", "21:00"]
        required: true,
        // Custom validator to ensure the timings array is not empty and has valid time formats.
        validate: {
            validator: function(v) {
                // Ensure the array itself is not empty
                if (v.length === 0) return false;
                // Ensure every string in the array matches the HH:MM format
                const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
                return v.every(time => timeRegex.test(time));
            },
            message: props => `Timings must be a non-empty array of valid "HH:MM" formatted times. Invalid value: ${props.value}`
        }
    },
    startDate: {
        type: Date,
        required: [true, 'Start date is required.'],
    },
    durationDays: {
        type: Number,
        required: [true, 'Duration in days is required.'],
        min: [1, 'Duration must be at least 1 day.'],
    },
    remainingStock: {
        type: Number,
        required: [true, 'Remaining stock is required.'],
        min: [0, 'Stock cannot be negative.'],
    },
    status: {
        type: String,
        enum: ['active', 'over'],
        default: 'active',
    },
}, { 
    timestamps: true,
    // **ENHANCEMENT**: Ensure virtual properties are included in JSON/Object outputs
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// **ENHANCEMENT**: Mongoose Middleware (pre-save hook)
// This hook runs automatically before a document is saved.
// It sets the correct 'unit' based on the 'type', ensuring data consistency.
PrescriptionSchema.pre('save', function(next) {
    // Only run this logic if the 'type' field is new or has been modified
    if (this.isModified('type') || this.isNew) {
        this.unit = this.type === 'tablet' ? 'qty' : 'ml';
    }
    next(); // Continue with the save operation
});

// **ENHANCEMENT**: Mongoose Virtual Property
// A virtual property is not stored in the database but can be accessed like a normal field.
// This creates a calculated 'endDate' for easy access in your application.
PrescriptionSchema.virtual('endDate').get(function() {
    const endDate = new Date(this.startDate);
    endDate.setDate(endDate.getDate() + this.durationDays);
    return endDate;
});

module.exports = mongoose.model('Prescription', PrescriptionSchema);