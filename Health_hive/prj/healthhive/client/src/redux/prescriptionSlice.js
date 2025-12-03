import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../api';

export const getPrescriptions = createAsyncThunk('prescriptions/get', async (_, { rejectWithValue }) => {
    try {
        const { data } = await api.fetchPrescriptions();
        return data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const addPrescription = createAsyncThunk('prescriptions/add', async (prescription, { rejectWithValue }) => {
    try {
        const { data } = await api.createPrescription(prescription);
        return data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const updatePrescription = createAsyncThunk(
    'prescriptions/update',
    async (prescription, { rejectWithValue }) => {
      try {
        const { _id, ...updatedData } = prescription;   // extract id
        const { data } = await api.updatePrescription(_id, updatedData);
        return data;
      } catch (error) {
        return rejectWithValue(error.response?.data || error.message);
      }
    }
  );
  
export const removePrescription = createAsyncThunk('prescriptions/remove', async (id, { rejectWithValue }) => {
    try {
        await api.deletePrescription(id);
        return id;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const restartOldPrescription = createAsyncThunk('prescriptions/restart', async (id, { rejectWithValue }) => {
    try {
        const { data } = await api.restartPrescription(id);
        return data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const markDoseAsTaken = createAsyncThunk('prescriptions/takeDose', async (id, { rejectWithValue }) => {
    try {
        const { data } = await api.takeDose(id);
        return data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

const prescriptionSlice = createSlice({
    name: 'prescriptions',
    initialState: {
        list: [],
        status: 'idle',
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getPrescriptions.pending, (state) => { state.status = 'loading'; })
            .addCase(getPrescriptions.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.list = action.payload;
            })
            .addCase(getPrescriptions.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })
            .addCase(addPrescription.fulfilled, (state, action) => {
                state.list.unshift(action.payload);
            })
            .addCase(updatePrescription.fulfilled, (state, action) => {
                const index = state.list.findIndex((p) => p._id === action.payload._id);
                if (index !== -1) {
                    state.list[index] = action.payload;  // Replace with the updated prescription
                }
            })
            .addCase(removePrescription.fulfilled, (state, action) => {
                state.list = state.list.filter((p) => p._id !== action.payload);
            })
            .addCase(restartOldPrescription.fulfilled, (state, action) => {
                const index = state.list.findIndex((p) => p._id === action.meta.arg);
                if (index !== -1) {
                    state.list[index].status = 'over';
                }
                state.list.unshift(action.payload);
            })
            .addCase(markDoseAsTaken.fulfilled, (state, action) => {
                const index = state.list.findIndex((p) => p._id === action.payload._id);
                if (index !== -1) {
                    state.list[index] = action.payload;
                }
            });
    },
});

export default prescriptionSlice.reducer;
