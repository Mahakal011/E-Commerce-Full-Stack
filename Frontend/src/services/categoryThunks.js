import {createAsyncThunk} from '@reduxjs/toolkit';
import API from './index';


export const fetchCategories = createAsyncThunk(
    'categoriess/fetchCategories',
    async(_, {rejectWithValue}) => {
        try {
            const response = await API.get('/category');
            // console.log(response);
            return response.data;
            
        } catch (error) {
            console.error("Error fetching products:", error);
            return rejectWithValue(
                error.response?.data || { message: 'Failed to fetch users' }
              );
        }
    });

    


