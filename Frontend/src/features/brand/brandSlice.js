import { createSlice } from "@reduxjs/toolkit";
import { fetchBrands } from "../../services/brandThunks";

const brandSlice = createSlice({
  name: "brands",
  initialState: {
    brands: [],
    status: "idle",
    error: null,
  },
  reducers:{},

 extraReducers: (builder) => {
    builder.addCase(fetchBrands.pending, (state) => {
      state.status = 'loading';
    });

    builder.addCase(fetchBrands.fulfilled, (state, action) => {
      state.status = 'success';
      state.brands = action.payload;
    });

    builder.addCase(fetchBrands.rejected, (state, action) => {
      state.status = 'failed';
      state.error = action.payload;
    });  
  }});

export default brandSlice.reducer;
