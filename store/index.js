import { configureStore } from '@reduxjs/toolkit';

import {
    persistStore,
    persistReducer,
} from 'redux-persist';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
    combineReducers,
} from 'redux';

import productsReducer from './products/productsSlice';
import cartReducer from './cart/cartSlice';
import usersReducer from './users/usersSlice';
import ordersReducer from './orders/ordersSlice';

const rootReducer = combineReducers({
    products: productsReducer,
    cart: cartReducer,
    users: usersReducer,
    orders: ordersReducer,
});

const persistConfig = {
    key: 'root',
    storage: AsyncStorage,
    whitelist: ['cart', 'users', 'orders'],
};

const persistedReducer = persistReducer(
    persistConfig,
    rootReducer
);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});

export const persistor = persistStore(store);