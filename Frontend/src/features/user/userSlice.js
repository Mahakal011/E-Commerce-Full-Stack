import { createSlice } from '@reduxjs/toolkit';
import {createUser} from '../../services/userThunks';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    user: {},
    status: 'idle',
    error: null
  },
  reducers: {},
    
  extraReducers: (builder) => {
    // create user
    builder.addCase(createUser.pending, (state) => {
      state.status = 'loading';
    });

    builder.addCase(createUser.fulfilled, (state, action) => {
      state.status = 'success';
      state.user = action.payload;
    });

    builder.addCase(createUser.rejected, (state, action) => {
      state.status = 'failed';
      state.error = action.payload;
    });
}});

export default userSlice.reducer;
