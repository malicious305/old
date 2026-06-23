import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'
export const fetchUser = createAsyncThunk(
    'user/fetchUser',
    async({username , password} , {rejectWithValue}) =>{
        try{
            const response = await axios.get(`http://localhost:3000/users?username=${username}&password=${password}`);
            const savedUser = response.data[0];
            if(!savedUser){
                return rejectWithValue("Invalid input data");
            }
            return savedUser;
        }catch(error){
            return rejectWithValue("Could not fetch");
        }
    }
)
export const userSlice = createSlice({
    name:'user',
    initialState:{
        user:null,
        isLogged:false,
        loading:false,
        error:null
    },
    reducers:{
        logout:(state) =>{
            state.user = null;
            state.isLogged = false;
            localStorage.removeItem("user");
            localStorage.removeItem("isLogged");
        },
        loadFromLocalStorage:(state) =>{
            const savedUser = localStorage.getItem('user');
            const savedLogin = localStorage.getItem('isLogged');
            if(savedUser && savedLogin){
                state.user = JSON.parse(savedUser);
                state.isLogged = JSON.parse(savedLogin);
            }
        }
    },
    extraReducers:(builder) =>{
        builder.addCase(fetchUser.pending , state =>{
            state.loading = true;
            state.error = null;
        })
               .addCase(fetchUser.fulfilled , (state,action) =>{
                    state.user = action.payload;
                    state.error = null;
                    state.loading = false;
                    state.isLogged = true;
                    localStorage.setItem('user' , JSON.stringify(action.payload));
                    localStorage.setItem('isLogged' , JSON.stringify(true));
               })
               .addCase(fetchUser.rejected , (state , action) =>{
                    state.error = action.payload;
                    state.loading = false;
               })
    }
})
export const {logout , loadFromLocalStorage} = userSlice.actions;
export default userSlice.reducer;