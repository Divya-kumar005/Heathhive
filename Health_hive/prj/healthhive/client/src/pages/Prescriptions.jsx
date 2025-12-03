import React, { useState } from 'react';
import './Prescriptions.css';
import { usePrescriptions } from '../hooks/usePrescriptions';
import { subscribeUserToPush } from '../utils/notificationUtils';
import PrescriptionCard from '../components/PrescriptionCard';
import Modal from '../components/Modal';
import PrescriptionForm from '../components/PrescriptionForm';
import { PrimaryButton, SecondaryButton } from '../components/common/Button';
import { calculateReminderDate } from '../utils/notificationUtils';


const Prescriptions = () => {
    const { prescriptions, status } = usePrescriptions();
    const [isModalOpen, setIsModalOpen] = useState(false);


const handleEnableNotifications = async () => {
    try {
        await subscribeUserToPush();

        const now = new Date();
        activePrescriptions.forEach((prescription) => {
            const reminderDate = calculateReminderDate(prescription);
            if (reminderDate && reminderDate <= now) {
                // Send immediate reminder
                new Notification(`💊 Reminder: ${prescription.name}`, {
                    body: 'Your prescription is about to run out in 2 days. Please restock.',
                });
            }
        });

        alert('Notifications have been enabled!');
    } catch (error) {
        console.error('Failed to subscribe the user: ', error);
        alert('Failed to enable notifications. Please grant permission and try again.');
    }
};
;

    const activePrescriptions = prescriptions.filter(p => p.status === 'active');
    const pastPrescriptions = prescriptions.filter(p => p.status === 'over');

    return (
        <div className="prescriptions-container">
            {isModalOpen && (
                <Modal onClose={() => setIsModalOpen(false)}>
                    <PrescriptionForm onClose={() => setIsModalOpen(false)} />
                </Modal>
            )}

            <div className="prescriptions-header">
                <div className="header-content-wrapper">
                    <h1 className="page-title">Your Prescriptions</h1>
                    <p className="page-subtitle">Manage your medications and track your health journey</p>
                </div>
                <div className="prescriptions-actions">
                    <SecondaryButton onClick={handleEnableNotifications}>
                        🔔 Enable Reminders
                    </SecondaryButton>
                    <PrimaryButton onClick={() => setIsModalOpen(true)}>
                        ➕ Add New
                    </PrimaryButton>
                </div>
            </div>

            {status === 'loading' && (
                <div className="loading-container">
                    <div className="loading"></div>
                    <p>Loading your prescriptions...</p>
                </div>
            )}
            
            {status === 'succeeded' && prescriptions.length === 0 && (
                <div className="empty-state">
                    <div className="empty-icon">💊</div>
                    <h3>No Prescriptions Yet</h3>
                    <p>Start your health journey by adding your first prescription</p>
                    <PrimaryButton onClick={() => setIsModalOpen(true)}>
                        Add Your First Prescription
                    </PrimaryButton>
                </div>
            )}

            {activePrescriptions.length > 0 && (
                <div className="prescriptions-section">
                    <div className="section-header">
                        <h2 className="section-title">Active Prescriptions</h2>
                        <span className="prescription-count">{activePrescriptions.length}</span>
                    </div>
                    <div className="prescriptions-grid">
                        {activePrescriptions.map((p) => <PrescriptionCard key={p._id} prescription={p} />)}
                    </div>
                </div>
            )}
            
            {pastPrescriptions.length > 0 && (
                <div className="prescriptions-section">
                    <div className="section-header">
                        <h2 className="section-title">Completed Prescriptions</h2>
                        <span className="prescription-count">{pastPrescriptions.length}</span>
                    </div>
                    <div className="prescriptions-grid">
                        {pastPrescriptions.map((p) => <PrescriptionCard key={p._id} prescription={p} />)}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Prescriptions;