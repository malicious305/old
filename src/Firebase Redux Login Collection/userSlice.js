import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
    name:'user',
    initialState:{
        user:null,
        isLogged:false,
        loading:true
    },
    reducers:{
        setUser:(state,action) =>{
            state.isLogged = true;
            state.loading = false;
            state.user = action.payload; // u global state stavlja usera koji prosledjujes i stavlja logged
        },
        logoutUser:(state) =>{
            state.isLogged = false;
            state.user = null;
            state.loading = false;
        }
    }
})
export const {setUser , logoutUser} = userSlice.actions;
export default userSlice.reducer;