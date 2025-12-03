import React, { useState } from 'react';
import './PrescriptionCard.css';
import { useDispatch } from 'react-redux';
import {
    removePrescription,
    restartOldPrescription,
    markDoseAsTaken,
} from '../redux/prescriptionSlice';
import { formatDate, getEndDate } from '../utils/dateUtils';
import {
    PrimaryButton,
    SecondaryButton,
    DangerButton,
} from './common/Button';
import PrescriptionForm from './PrescriptionForm';

const PrescriptionCard = ({ prescription }) => {
    const dispatch = useDispatch();
    const isOver = prescription.status === 'over';
    const [isEditing, setIsEditing] = useState(false);

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this prescription?')) {
            dispatch(removePrescription(prescription._id));
        }
    };

    const handleRestart = () => {
        if (window.confirm('Restart this prescription with the same details from today?')) {
            dispatch(restartOldPrescription(prescription._id));
        }
    };

    const handleTakeDose = () => {
        dispatch(markDoseAsTaken(prescription._id));
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleCloseEdit = () => {
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div className="card editing">
                <PrescriptionForm
                    initialData={prescription}  // Pass the prescription data for editing
                    onClose={handleCloseEdit}
                />
            </div>
        );
    }

    return (
        <div className={`card ${isOver ? 'is-over' : ''}`}>
            <div>
                <div className="card-header">
                    <h3 className="card-title">{prescription.medicineName}</h3>
                    <span className={`card-status status-${prescription.status}`}>
                        {prescription.status}
                    </span>
                </div>
                <p className="card-dosage">
                    {prescription.dosage} {prescription.unit} per dose
                </p>

                <div className="card-details">
                    <p>
                        <span>Timings:</span> {prescription.timings.join(', ')}
                    </p>
                    <p>
                        <span>Duration:</span>{' '}
                        {formatDate(prescription.startDate)} to{' '}
                        {formatDate(
                            getEndDate(prescription.startDate, prescription.durationDays)
                        )}
                    </p>
                    <p>
                        <span>Stock Left:</span> {prescription.remainingStock}{' '}
                        {prescription.unit}
                    </p>
                </div>
            </div>

            <div className="card-footer">
                {!isOver && (
                    <PrimaryButton onClick={handleEdit} small>
                        Edit
                    </PrimaryButton>
                )}
                {isOver ? (
                    <PrimaryButton onClick={handleRestart} small>
                        Restart
                    </PrimaryButton>
                ) : (
                    <SecondaryButton onClick={handleTakeDose} className="green" small>
                        Take Dose
                    </SecondaryButton>
                )}
                <DangerButton onClick={handleDelete} small>
                    Delete
                </DangerButton>
            </div>
        </div>
    );
};

export default PrescriptionCard;
