// client/src/hooks/usePrescriptions.js

import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getPrescriptions } from '../redux/prescriptionSlice';

export const usePrescriptions = () => {
    const dispatch = useDispatch();
    
    // Get BOTH the prescriptions state AND the user info
    const { list: prescriptions, status, error } = useSelector((state) => state.prescriptions);
    const { userInfo } = useSelector((state) => state.auth); // <-- ADD THIS LINE

    useEffect(() => {
        // ** THE FIX IS HERE **
        // Only dispatch the action if a user is logged in AND we haven't fetched data yet.
        if (userInfo && status === 'idle') {
            dispatch(getPrescriptions());
        }
    }, [status, dispatch, userInfo]); // <-- ADD userInfo to the dependency array

    return { prescriptions, status, error };
};