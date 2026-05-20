import { createSlice } from '@reduxjs/toolkit';

import { products } from '../../data/products';

const productsSlice = createSlice({
    name: 'products',
    initialState: {
        items: products,
    },
    reducers: {},
});

export default productsSlice.reducer;