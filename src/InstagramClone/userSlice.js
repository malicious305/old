import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
    name:"user",
    initialState:{
        user:null,
        isLogged:false,
        loading:true
    },
    reducers:{
        setUser:(state,action) =>{
            state.user = action.payload;
            state.isLogged = true;
            state.loading = false;
        },
        logoutUser:(state) =>{
            state.user = null;
            state.isLogged = false;
        },
        setLoading:(state,action) =>{
            state.loading = action.payload;
        }
    }
})
export const {setUser , logoutUser , setLoading} = userSlice.actions;
export default userSlice.reducer;
