import { GET_ROLE_SUCCESS } from "../constants/role.constant";
let previousRoles = localStorage.getItem('allRoles') && localStorage.getItem('allRoles') !== "undefined" ?
    JSON.parse(localStorage.getItem('allRoles')) : []

const initialState = {
    allRoles: previousRoles ?? []

}

export const roleReducer = (state = initialState, action) => {

    switch (action.type) {
        case GET_ROLE_SUCCESS:
            localStorage.setItem('allRoles', JSON.stringify(action.payload))

            return {
                ...state,
                allRoles: [...action.payload]
            }
        default:
            return state
    }

}