import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../redux/authSlice';
import { SecondaryButton } from './common/Button';
import axios from 'axios';
import '../App.css';

const Header = () => {
    const { userInfo } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = async () => {
        try {
            await axios.post(`${process.env.REACT_APP_API_URL}/api/users/logout`);
            dispatch(logout());
            navigate('/');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <header className="app-header">
            <div className="header-content">
                <div>
                    <h1 className="header-title" onClick={() => navigate('/')}>
                        HealthHive
                    </h1>
                    {userInfo && <p className="header-subtitle">Welcome, {userInfo.name}</p>}
                </div>

                <div className="header-actions">
                    {userInfo ? (
                        <>
                           <SecondaryButton onClick={() => navigate('/dashboard/disease-info')}>
                                Health Guide
                           </SecondaryButton>
                           <SecondaryButton onClick={() => navigate('/dashboard/prescriptions')}>
                                My Prescriptions
                           </SecondaryButton>
                           <SecondaryButton onClick={logoutHandler}>
                                Logout
                           </SecondaryButton>
                        </>
                    ) : (
                        <>
                           <SecondaryButton onClick={() => navigate('/login')}>
                                Sign In
                           </SecondaryButton>
                           <SecondaryButton onClick={() => navigate('/signup')}>
                                Sign Up
                           </SecondaryButton>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;