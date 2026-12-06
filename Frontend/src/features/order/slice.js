
import { createSlice } from '@reduxjs/toolkit';
import {fetchOrders} from '../../services/orderThunks';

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
      state.categories = action.payload;
      state.filteredItems = action.payload;
    });

    builder.addCase(fetchOrders.rejected, (state, action) => {
      state.status = 'failed';
      state.error = action.payload;
      state.filteredItems = [];
    });  
}});

export default orderSlice.reducer;
