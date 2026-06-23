import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
    name:'user',
    initialState:{
        user:null,
        loading:true,
        isLogged:false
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
            state.loading = false;
        }
    }

})
export const {setUser , logoutUser} = userSlice.actions;
export default userSlice.reducer;