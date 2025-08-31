import { createContext } from "react";

// 1. --- Reducer és kezdeti állapot ---
export const initialState = {};

export function reducer(state, action) {
  switch (action.type) {
    case "TESZT":
      console.log("hello");
      return { ...state };

    default:
      return state;
  }
}

// 2. --- Context létrehozása, hogy a state és dispatch elérhető legyen bárhol ---
export const AppContext = createContext();
