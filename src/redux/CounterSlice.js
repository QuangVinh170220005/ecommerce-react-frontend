import { createSlice } from "@reduxjs/toolkit";

const qtyCart = () =>{
    const cart = JSON.parse(localStorage.getItem("cart") || "{}");

    let total = 0;
    Object.values(cart).map((qty) => {
        total += qty;
    });

    return total;
}

const counterCartSlice = createSlice({
    name: 'cart',
    initialState: {
        qty: qtyCart()
    },
    reducers: {
        setCartQty: (state, action) =>{
            state.qty = action.payload
        }
    }
})

export const {setCartQty} = counterCartSlice.actions
export default counterCartSlice.reducer