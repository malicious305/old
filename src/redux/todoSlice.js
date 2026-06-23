import { createSlice } from '@reduxjs/toolkit'; 
// Uvozimo funkciju createSlice iz Redux Toolkita.
// createSlice nam pomaže da napravimo slice, tj. deo globalnog stanja sa akcijama i reducerima.

const initialState = {
  todos: []  // Ovde definišemo početno stanje za ovaj slice — prazna lista zadataka
};

const todoSlice = createSlice({
  name: 'todo',          // Ime slice-a, koristi se da bi Redux znao koji deo stanja menjaš
  initialState,          // Početno stanje koje si definisao gore
  reducers: {            // Ovde pišeš funkcije (reduzere) koje menjaju stanje

    // Dodavanje novog zadatka
    addTodo: (state, action) => {
      // U state.todos dodajemo novi objekat koji predstavlja zadatak
      state.todos.push({
        id: Date.now(),         // Jedinstveni ID za zadatak (koristimo timestamp)
        text: action.payload,   // Tekst zadatka dolazi kao payload iz akcije
        completed: false        // Na početku je zadatak označen kao nezavršen
      });
    },

    // Menjanje statusa zadatka na završen/nezavršen
    toggleTodo: (state, action) => {
      // Pronađemo zadatak sa ID-jem koji dolazi kao payload akcije
      const todo = state.todos.find(todo => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed; // Promenimo status na suprotni (true ili false)
      }
    },

    // Uklanjanje zadatka iz liste
    removeTodo: (state, action) => {
      // Iz state.todos pravimo novi niz koji ne sadrži zadatak sa datim ID-jem
      state.todos = state.todos.filter(todo => todo.id !== action.payload);
    }
  }
});

// Exportujemo akcije koje možemo koristiti u komponentama za slanje (dispatch) promena
export const { addTodo, toggleTodo, removeTodo } = todoSlice.actions;

// Exportujemo reducer kao default export da ga ubacimo u store
export default todoSlice.reducer;
