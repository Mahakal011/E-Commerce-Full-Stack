import {configureStore} from '@reduxjs/toolkit'
import cartReducer from "../../features/cart/cartSlice"
import productReducer from '../../features/products/productSlice'
import categoryReducer from '../../features/categories/categorySlice'
import brandReducer from '../../features/brand/brandSlice'
import userReducer from '../../features/user/userSlice'
import loginReducer from '../../features/login/loginSlice'
import orderReducer from '../../features/order/orderSlice'


const store = configureStore ({
    reducer : {
        cart: cartReducer,
        products: productReducer,
        categories:categoryReducer,
        brands:brandReducer,
        user: userReducer,
        login: loginReducer,
        orders: orderReducer
    },
    
});

export default store;