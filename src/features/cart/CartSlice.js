import { createSlice ,createAsyncThunk } from "@reduxjs/toolkit";
import cartItems from "../../cartItems";
const initialState = {
    cartItems: [],
    isLoading: true,
    amount: 3,
    total:0
}
const url = 'https://www.course-api.com/react-useReducer-cart-project';
export const getCartItems = createAsyncThunk('cart/getCartItems', () => {
  return fetch(url)
    .then((resp) => resp.json())
    .catch((err) => console.log(error));
});
const cartSlice = createSlice({
    name: 'cart',
    initialState,
    extraReducers:(builder)=> {
        builder.addCase(getCartItems.pending, (state) => {
            state.isLoading=true
        }).addCase(getCartItems.fulfilled, (state,action) => {
            state.isLoading = false
            console.log(action)
            state.cartItems = action.payload
        }).addCase(getCartItems.rejected, (state) => {
            state.isLoading=false
        })   
    },
    reducers: {
        clearCart: (state) => {
            state.cartItems=[]
        },
        removeItem: (state, action) => {
            const itemId = action.payload
            state.cartItems = state?.cartItems?.filter((item)=>item.id!==itemId)
        },
        increaseItem: (state, action) => {
             const itemId = action.payload
             const cartItem = state.cartItems?.find((item) => item.id === itemId)
            cartItem.amount = cartItem.amount + 1
        },
        decreaseItem : (state, action) => {
             const itemId = action.payload
             const cartItem = state.cartItems?.find((item) => item.id === itemId)
            cartItem.amount = cartItem.amount - 1
            if (cartItem.amount < 1) {
                state.cartItems = state?.cartItems?.filter((item)=>item.id!==itemId)
            }
        },
        calculateTotal: (state) => {
            let amount = 0
            let total = 0
            state?.cartItems.forEach((item) => {
                amount += item.amount
                total += item.price * item.amount
            })
            state.amount = amount
            state.total = total
        }
    }
})


export const {clearCart,removeItem,increaseItem,decreaseItem,calculateTotal}=cartSlice.actions


export default cartSlice.reducer