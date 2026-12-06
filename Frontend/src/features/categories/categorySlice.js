import { createSlice } from '@reduxjs/toolkit';
import {fetchCategories} from '../../services/categoryThunks';

const categorySlice = createSlice({
  name: 'categories',
  initialState: {
    categories: [],
    status: 'idle',
    error: null
  },
  reducers: {},
    
  extraReducers: (builder) => {
    builder.addCase(fetchCategories.pending, (state) => {
      state.status = 'loading';
    });

    builder.addCase(fetchCategories.fulfilled, (state, action) => {
      state.status = 'success';
      state.categories = action.payload;
      state.filteredItems = action.payload;
    });

    builder.addCase(fetchCategories.rejected, (state, action) => {
      state.status = 'failed';
      state.error = action.payload;
      state.filteredItems = [];
    });  
}});

export default categorySlice.reducer;
