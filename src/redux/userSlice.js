import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Async thunk za login
export const loginUser = createAsyncThunk(
  "user/loginUser",
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        `http://localhost:3000/users?username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`
      );
      if (res.data.length === 0) {
        return rejectWithValue("Wrong credentials");
      }
      return res.data[0]; // vraćamo korisnika
    } catch (err) {
      return rejectWithValue("Error while logging in");
    }
  }
);

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: null,
    isLogged: false,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isLogged = false;
      state.error = null;
      localStorage.removeItem("user");
      localStorage.removeItem("isLogged");
    },
    loadUserFromStorage: (state) => {
      const savedUser = localStorage.getItem("user");
      const savedLogged = localStorage.getItem("isLogged");
      if (savedUser && savedLogged) {
        state.user = JSON.parse(savedUser);
        state.isLogged = JSON.parse(savedLogged);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isLogged = true;
        localStorage.setItem("user", JSON.stringify(action.payload));
        localStorage.setItem("isLogged", "true");
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, loadUserFromStorage } = userSlice.actions;
export default userSlice.reducer;
