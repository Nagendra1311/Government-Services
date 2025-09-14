import { combineReducers } from "@reduxjs/toolkit";
import { userReducer } from "./user.reducer";
import { roleReducer } from "./role.reducer";
import { serviceReducer } from "./service.reducer";
import { MobileReducer } from "./mobile.reducer";


export const rootReducer = combineReducers({
    user: userReducer,
    role: roleReducer,
    service: serviceReducer,
    mobile: MobileReducer
})