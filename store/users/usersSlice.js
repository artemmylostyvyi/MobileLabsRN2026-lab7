import { createSlice } from '@reduxjs/toolkit';

const usersSlice = createSlice({
    name: 'users',
    initialState: {
        checkoutData: {
            fullName: '',
            email: '',
            phone: '',
            address: '',
        },
    },
    reducers: {
        saveUserData: (state, action) => {
            state.checkoutData = action.payload;
        },
    },
});

export const {
    saveUserData,
} = usersSlice.actions;

export default usersSlice.reducer;