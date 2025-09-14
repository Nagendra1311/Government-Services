import { GET_SERVICE_SUCCESS } from "../constants/service.constant";


const initialState = {
    services: [],

}


export const serviceReducer = (state = initialState, action) => {

    switch (action.type) {
        case GET_SERVICE_SUCCESS:
            localStorage.setItem('services', JSON.stringify(action.payload))

            return {
                ...state,
                services: [...action.payload]
            }
        default:
            return state
    }

}