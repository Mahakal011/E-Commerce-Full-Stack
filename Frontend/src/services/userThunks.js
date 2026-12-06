import { createAsyncThunk } from '@reduxjs/toolkit';
import API from './index';

/**
 * Creates a new user.
 * 
 * @param {Object} user - User data.
 * @param {string} user.name - User name.
 * @param {string} user.email - User email.
 * @param {string} user.password - User password.
 * @param {string} user.mobile - User mobile number.
 * 
 * @returns {Promise<Object>} User data.
 */
export const createUser = createAsyncThunk(
    'users/createUser',
    async(user, {rejectWithValue}) => {
        try {
            const response = await API.post('/user', {
                name: user.name,
                email: user.email,
                password: user.password,
                mobile: user.mobile
            });
            return response.data;
        } catch (error) {
            console.error("Error creating user:", error);
            return rejectWithValue(
                error.response?.data || { message: 'Failed to create user' }
            );
        }
    }
);

/**
 * Logs in a user.
 * 
 * @param {Object} user - User data.
 * @param {string} user.email - User email.
 * @param {string} user.password - User password.
 * 
 * @returns {Promise<Object>} User data.
 */
export const loginUser = createAsyncThunk(
    'users/loginUser',
    async(user, {rejectWithValue}) => {
        try {
            const response = await API.post('/user/login', {
                email: user.email,
                password: user.password
            });
            return response.data;
        } catch (error) {
            console.error("Error logging in user:", error);
            return rejectWithValue(
                error.response?.data || { message: 'Failed to login user' }
            );
        }
    }
);