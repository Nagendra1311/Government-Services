import { GET_USER_SUCCESS, LOGIN_USER_SUCCESS, LOGOUT_USER_SUCCESS } from "../constants/user.constants";


const previousLoginUser = localStorage.getItem('loginUser') && localStorage.getItem('loginUser') !== "undefined" ? JSON.parse(localStorage.getItem('loginUser')) : {
    name: '',
    email: '',
    contact: ''
}
const initialState = {
    allUsers: [],
    loginUser: previousLoginUser ?? {
        name: '',
        email: '',
        contact: ''
    },

}

export const userReducer = (state = initialState, action) => {

    switch (action.type) {
        case GET_USER_SUCCESS:
            return {
                ...state,
                allUsers: [...action.payload]
            }

        case LOGIN_USER_SUCCESS:
            localStorage.setItem('loginUser', JSON.stringify(action.payload))
            return {
                ...state,
                loginUser: { ...action.payload }
            }

        case LOGOUT_USER_SUCCESS:
            localStorage.removeItem('loginUser')
            localStorage.removeItem('token')

            return {
                ...state,
                loginUser: {
                    name: '',
                    email: '',
                    contact: ''
                },
            }

        default:
            return state
    }

}



