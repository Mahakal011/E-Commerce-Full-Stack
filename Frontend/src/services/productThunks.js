import {createAsyncThunk} from '@reduxjs/toolkit';
import API from './index';

export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async({ searchQuery = '', categoryId , minRange= 10000, maxRange= 80000 , brandIds=[]} = {}, {rejectWithValue}) => {
        try {
            const response = await API.get('/product', {
                params: {
                    search: searchQuery,
                    categoryId: categoryId,
                    minRange: minRange,
                    maxRange: maxRange,
                    brandIds: brandIds.join(';')
                }
            });
            // console.log(response);
            return response.data;
            
            
            
        } catch (error) {
            console.error("Error fetching products:", error);
            return rejectWithValue(
                error.response?.data || { message: 'Failed to fetch users' }
              );
        }
    });

