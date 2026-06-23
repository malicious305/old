import {createSlice} from '@reduxjs/toolkit'

export const favoritesSlice = createSlice({
    name:'favorite',
    initialState:{
        favorites:[]
    },
    reducers:{
        loadFromStorage: (state) => { //ovo je kljuc da radi
            const saved = localStorage.getItem('favorites');
            state.favorites = saved ? JSON.parse(saved) : [];
        },
        addFavorite:(state,action) =>{
            state.favorites.push(action.payload);
            localStorage.setItem('favorites' , JSON.stringify(state.favorites));
        },
        removeFavorite:(state,action) =>{
            state.favorites = state.favorites.filter(movie => movie.id !== action.payload);
            localStorage.setItem('favorites' , JSON.stringify(state.favorites));
        }
    }
})
export const {loadFromStorage , addFavorite , removeFavorite} = favoritesSlice.actions;
export default favoritesSlice.reducer;