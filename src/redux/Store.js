import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./CounterSlice";

export const Store = configureStore({
    reducer: {
        cart: cartReducer
    }
})