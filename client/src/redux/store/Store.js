import { configureStore } from '@reduxjs/toolkit'
import { rootReducer } from "../Reducers/root.reducer";
import createSagaMiddleware from 'redux-saga'
import { root } from '../saga/root.saga';


const sagaMiddleware = createSagaMiddleware();

export const Store = configureStore({
    reducer: rootReducer,
    middleware: (defaultMiddleware) => defaultMiddleware({ serializableCheck: false }).concat(sagaMiddleware),
    devTools: process.env.NODE_ENV === 'development' ? true : false,

})
sagaMiddleware.run(root)