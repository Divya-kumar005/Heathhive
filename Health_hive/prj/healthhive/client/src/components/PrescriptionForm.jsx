import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addPrescription, updatePrescription } from '../redux/prescriptionSlice';
import { getTodayString } from '../utils/dateUtils';
import './PrescriptionForm.css';
import { PrimaryButton, SecondaryButton } from './common/Button';

const PrescriptionForm = ({ onClose, initialData = null }) => {
    const dispatch = useDispatch();

    const [formData, setFormData] = useState({
        medicineName: '',
        type: 'tablet',
        dosage: '',
        timings: '09:00',
        startDate: getTodayString(),
        durationDays: '',
        remainingStock: '',
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                ...initialData,
                dosage: initialData.dosage.toString(),
                timings: initialData.timings.join(', '), // convert array to string
                durationDays: initialData.durationDays.toString(),
                remainingStock: initialData.remainingStock.toString(),
            });
        }
    }, [initialData]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
    
        const finalData = {
            ...formData,
            unit: formData.type === 'tablet' ? 'qty' : 'ml',
            timings: formData.timings.split(',').map(t => t.trim()),
            dosage: Number(formData.dosage),
            durationDays: Number(formData.durationDays),
            remainingStock: Number(formData.remainingStock),
        };
    
        if (initialData?._id) {
            // ✅ send _id + updated fields in one object
            dispatch(updatePrescription({ _id: initialData._id, ...finalData }));
        } else {
            dispatch(addPrescription(finalData));
        }
    
        onClose();
    };
    

    return (
        <form className="form" onSubmit={handleSubmit}>
            <h2 className="form-title">{initialData ? 'Edit Prescription' : 'New Prescription'}</h2>

            <div className="form-group">
                <label htmlFor="medicineName">Medicine Name</label>
                <input type="text" name="medicineName" value={formData.medicineName} onChange={handleChange} required />
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="type">Type</label>
                    <select name="type" value={formData.type} onChange={handleChange}>
                        <option value="tablet">Tablet</option>
                        <option value="tonic">Tonic</option>
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="dosage">Dosage ({formData.type === 'tablet' ? 'qty' : 'ml'})</label>
                    <input type="number" name="dosage" value={formData.dosage} onChange={handleChange} required min="1" />
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="timings">Timings (comma-separated, e.g., 09:00, 21:00)</label>
                <input type="text" name="timings" value={formData.timings} onChange={handleChange} required />
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="startDate">Start Date</label>
                    <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label htmlFor="durationDays">Duration (Days)</label>
                    <input type="number" name="durationDays" value={formData.durationDays} onChange={handleChange} required min="1" />
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="remainingStock">Starting Stock ({formData.type === 'tablet' ? 'qty' : 'ml'})</label>
                <input type="number" name="remainingStock" value={formData.remainingStock} onChange={handleChange} required min="1" />
            </div>

            <div className="form-actions">
                <SecondaryButton type="button" onClick={onClose}>Cancel</SecondaryButton>
                <PrimaryButton type="submit">
                    {initialData ? 'Update Prescription' : 'Save Prescription'}
                </PrimaryButton>
            </div>
        </form>
    );
};

export default PrescriptionForm;
