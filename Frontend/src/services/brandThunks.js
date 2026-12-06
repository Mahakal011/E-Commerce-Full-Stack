import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "./index"; 

export const fetchBrands = createAsyncThunk(
    "brands/fetchBrands",
    async (_, { rejectWithValue }) => {
      try {
        const response = await API.get("/brand"); 
        return response.data;
      } catch (error) {
        return rejectWithValue(
          error.response?.data || { message: "Failed to fetch brands" }
        );
      }
    }
  );