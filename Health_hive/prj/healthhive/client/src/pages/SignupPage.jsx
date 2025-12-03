// client/src/pages/SignupPage.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setCredentials } from '../redux/authSlice';
import { PrimaryButton } from '../components/common/Button';
import API from '../api';

const SignupPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { userInfo } = useSelector((state) => state.auth);

    useEffect(() => {
        if (userInfo) {
            navigate('/dashboard');
        }
    }, [navigate, userInfo]);

    const submitHandler = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert('Passwords do not match');
        } else {
            try {
                const res = await API.post('/api/users/register', { name, email, password });
                dispatch(setCredentials(res.data));
                navigate('/dashboard');
            } catch (err) {
                alert(err?.response?.data?.message || err.error);
            }
        }
    };

    return (
        <div style={{ maxWidth: '500px', margin: '2rem auto' }}>
            <form className="form" onSubmit={submitHandler}>
                <h1 className="form-title">Sign Up</h1>
                 <div className="form-group">
                    <label>Name</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label>Confirm Password</label>
                    <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
                </div>
                <PrimaryButton type="submit">Register</PrimaryButton>
                <p style={{ marginTop: '1rem', textAlign: 'center' }}>
                    Already have an account? <a href="/login" style={{ color: 'var(--primary-color)', textDecoration: 'none', fontWeight: '600' }}>Login here</a>
                </p>
            </form>
        </div>
    );
};

export default SignupPage;