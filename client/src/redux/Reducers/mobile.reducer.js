import { GET_MOBILE_SUCCESS } from "../constants/mobile.constant"

let previousRoles = localStorage.getItem('allMobiles') && localStorage.getItem('allMobiles') !== "undefined" ?
    JSON.parse(localStorage.getItem('allMobiles')) : []

const initialState = {
    allMobiles: previousRoles ?? []

}

export const MobileReducer = (state = initialState, action) => {

    switch (action.type) {
        case GET_MOBILE_SUCCESS:
            localStorage.setItem('allMobiles', JSON.stringify(action.payload))

            return {
                ...state,
                allMobiles: [...action.payload]
            }
        default:
            return state
    }

}