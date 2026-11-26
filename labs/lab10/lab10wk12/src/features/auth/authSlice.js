import {createSlice} from '@reduxjs/toolkit';

const initialState  =  {
    token : null, 
    user  : null, 
    error : null
};

const authSlice = createSlice({
    name : 'auth',
    initialState, 
    reducers: {
        loginSuccess(state, action){
            state.token  =  action.payload.token;
            state.user   =  action.payload.user;
            state.error  =  null;
        },
         loginFailed(state, action){
            state.token  =  null;
            state.user   =  null;
            state.error  =  action.payload;
        },
         logout(state, action){
            state.token  =  null;
            state.user   =  null;
            state.error  =  null;
        },
    },
});


export const{ loginSuccess, loginFailed, logout} = authSlice.actions;
export default authSlice.reducer;