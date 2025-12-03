// client/src/pages/LoginPage.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setCredentials } from '../redux/authSlice';
import { PrimaryButton } from '../components/common/Button';
import API from '../api';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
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
        try {
            const res = await API.post('/api/users/login', { email, password });
            dispatch(setCredentials(res.data));
            navigate('/dashboard');
        } catch (err) {
            alert(err?.response?.data?.message || err.error);
        }
    };

    return (
        <div style={{ maxWidth: '500px', margin: '2rem auto' }}>
            <form className="form" onSubmit={submitHandler}>
                <h1 className="form-title">Sign In</h1>
                <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
                <PrimaryButton type="submit">Sign In</PrimaryButton>
                <p style={{ marginTop: '1rem', textAlign: 'center' }}>
                    New User? <a href="/signup" style={{ color: 'var(--primary-color)', textDecoration: 'none', fontWeight: '600' }}>Register here</a>
                </p>
            </form>
        </div>
    );
};

export default LoginPage;