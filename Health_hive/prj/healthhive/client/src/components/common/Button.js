import React from 'react';
import './Button.css'

const Button = ({ children, onClick, className = '', type = 'button', small = false }) => {
    const sizeClass = small ? 'btn-small' : '';
    return (
        <button type={type} className={`btn ${className} ${sizeClass}`} onClick={onClick}>
            {children}
        </button>
    );
};

export const PrimaryButton = (props) => <Button {...props} className={`btn-primary ${props.className || ''}`} />;
export const SecondaryButton = (props) => <Button {...props} className={`btn-secondary ${props.className || ''}`} />;
export const DangerButton = (props) => <Button {...props} className={`btn-danger ${props.className || ''}`} />;