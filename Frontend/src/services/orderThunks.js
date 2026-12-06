import {createAsyncThunk} from '@reduxjs/toolkit';
import API from './index';



export const createOrder = createAsyncThunk(
    'orders/createOrder',
    async(order, {rejectWithValue}) => {
        try {
            const response = await API.post('/order', order);

            // console.log(response);
            return response.data;
            
        } catch (error) {
            console.error("Error fetching orders:", error);
            return rejectWithValue(
                error.response?.data || { message: 'Failed to fetch orders' }
              );
        }
    });


    export const fetchOrders = createAsyncThunk(
        'orders/fetchOrders',
        async(order, {rejectWithValue}) => {
            try {
                const response = await API.get('/order');
    
                // console.log(response);
                return response.data;
                
            } catch (error) {
                console.error("Error fetching orders:", error);
                return rejectWithValue(
                    error.response?.data || { message: 'Failed to fetch orders' }
                  );
            }
        });

    


