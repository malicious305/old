import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Async thunk za login
export const loginUser = createAsyncThunk(
  "user/loginUser",
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        `http://localhost:3000/users?username=${encodeURIComponent(
          username
        )}&password=${encodeURIComponent(password)}`
      );
      if (res.data.length === 0) {
        return rejectWithValue("Wrong credentials");
      }
      return res.data[0];
    } catch (err) {
      return rejectWithValue("Error while logging in");
    }
  }
);

// Učitavanje iz localStorage
const savedUser = localStorage.getItem("user");
const savedLogged = localStorage.getItem("isLogged");

const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  isLogged: savedLogged ? JSON.parse(savedLogged) : false,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isLogged = false;
      state.error = null;
      localStorage.removeItem("user");
      localStorage.removeItem("isLogged");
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

export const { logout } = userSlice.actions;
export default userSlice.reducer;
