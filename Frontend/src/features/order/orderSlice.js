
import { createSlice } from '@reduxjs/toolkit';
import {fetchOrders} from '../../services/orderThunks';
import {createOrder} from '../../services/orderThunks';

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    orders: [],
    status: 'idle',
    error: null
  },
  reducers: {},
    
  extraReducers: (builder) => {
    builder.addCase(fetchOrders.pending, (state) => {
      state.status = 'loading';
    });

    builder.addCase(fetchOrders.fulfilled, (state, action) => {
      state.status = 'success';
      state.orders = action.payload;
    });

    builder.addCase(fetchOrders.rejected, (state, action) => {
      state.status = 'failed';
      state.error = action.payload;
    });  


    builder.addCase(createOrder.pending, (state) => {
        state.status = 'loading';
      });
  
      builder.addCase(createOrder.fulfilled, (state, action) => {
        state.status = 'success';
      });
  
      builder.addCase(createOrder.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });  
}});

export default orderSlice.reducer;
