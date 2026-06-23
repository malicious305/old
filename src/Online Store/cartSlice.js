import { createSlice } from "@reduxjs/toolkit";

export const cartSlice = createSlice({
    name:'items',
    initialState:{
        items:[],
    },
    reducers:{
        loadItemsFromStorage:(state) =>{
            const savedItems = localStorage.getItem('items');
            state.items = savedItems ?  JSON.parse(savedItems) : [];
        },
        addItem:(state,action) =>{
                const existing = state.items.find(item => item.id === action.payload.id);
                if(existing){
                    existing.quantity += 1;
                }
                else{
                    state.items.push({...action.payload , quantity:1});
                }
                localStorage.setItem('items' , JSON.stringify(state.items));
        },
        removeItem:(state,action) =>{
                state.items = state.items.filter(item => item.id !== action.payload);
                localStorage.setItem('items', JSON.stringify(state.items));
        },
        quantityIncrement:(state , action) =>{
                const existing = state.items.find(item => item.id === action.payload);
                if(existing){
                    existing.quantity += 1;
                }
                localStorage.setItem('items', JSON.stringify(state.items));
        },
        quantityDecrement:(state,action) =>{
                const existing = state.items.find(item => item.id === action.payload);
                if(existing){
                    if(existing.quantity > 1){
                        existing.quantity -= 1;
                    }else{
                        state.items = state.items.filter(item => item.id !== action.payload);
                    }
                }
                localStorage.setItem('items', JSON.stringify(state.items));
        },
        clearCart:(state) =>{
            state.items = [];
        }
    }
})
export const {addItem , clearCart , removeItem , quantityIncrement , quantityDecrement , loadItemsFromStorage} = cartSlice.actions;
export default cartSlice.reducer;