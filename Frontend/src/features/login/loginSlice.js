import { createSlice } from '@reduxjs/toolkit';
import {loginUser} from '../../services/userThunks';

const loginSlice = createSlice({
  name: 'login',
  initialState: {
    token: "",
    user: null,
    isLoggedIn: false,
    status: 'idle',
    error: null
  },
  reducers: {
    logout: (state) => {
      // Reset the state to initial values
      state.user = null;
      state.token = null;
      state.isLoggedIn = false;
      state.loading = false;
      state.error = null;
      
      // Clear localStorage
      // localStorage.removeItem('token');
      // localStorage.removeItem('user');
      },
  },
    
  extraReducers: (builder) => {
   
    builder.addCase(loginUser.pending, (state) => {
      state.status = 'loading';
    });

    builder.addCase(loginUser.fulfilled, (state,action) => {
      state.status = 'success';
      state.isLoggedIn = true;
      state.token = action.payload.token;
      state.user = action.payload.user;
      localStorage.setItem('token', action.payload.token);
    });

    builder.addCase(loginUser.rejected, (state,action) => {
      state.status = 'failed';
      state.error = action.payload;
    });
}});

export const {
  logout,
} = loginSlice.actions;

export default loginSlice.reducer;
