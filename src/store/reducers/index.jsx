import { combineReducers } from "@reduxjs/toolkit";
import adminReducer from './adminReducers';
import authReducer from "../auth/authSlice"
const rootReducer = combineReducers({
    admin: adminReducer,
    auth: authReducer
})

export default rootReducer