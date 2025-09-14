import { ADD_ADMIN_ERROR, ADD_ADMIN_START, ADD_ADMIN_SUCCESS, ADD_USER_ERROR, ADD_USER_START, ADD_USER_SUCCESS, DELETE_USER_ERROR, DELETE_USER_START, DELETE_USER_SUCCESS, EDIT_USER_ERROR, EDIT_USER_START, EDIT_USER_SUCCESS, GET_USER_ERROR, GET_USER_START, GET_USER_SUCCESS, LOGIN_USER_ERROR, LOGIN_USER_START, LOGIN_USER_SUCCESS, LOGOUT_USER_ERROR, LOGOUT_USER_START, LOGOUT_USER_SUCCESS } from "../constants/user.constants"


// add user
export const addUserStart = (data) => (
    {
        type: ADD_USER_START,
        payload: data
    }
)

export const addUserSuccess = (data) => (

    {
        type: ADD_USER_SUCCESS,
        payload: data
    }
)
export const addUserError = (error) => ({
    type: ADD_USER_ERROR,

})
//get user
export const getUserStart = () => (
    {
        type: GET_USER_START,
    }
)

export const getUserSuccess = (data) => ({
    type: GET_USER_SUCCESS,
    payload: data
}
)
export const getUserError = (error) => ({
    type: GET_USER_ERROR,

})

//edit user
export const editUserStart = (data) => (
    {
        type: EDIT_USER_START,
        payload: data
    }
)

export const editUserSuccess = (data) => ({
    type: EDIT_USER_SUCCESS,
    payload: data
}
)
export const editUserError = (error) => ({
    type: EDIT_USER_ERROR,

})


//delete user
export const deleteUserStart = (data) => (
    {
        type: DELETE_USER_START,
        payload: data
    }
)

export const deleteUserSuccess = (data) => ({
    type: DELETE_USER_SUCCESS,
    payload: data
}
)
export const deleteUserError = (error) => ({
    type: DELETE_USER_ERROR,

})



//login user
export const loginUserStart = (user) => (
    {
        type: LOGIN_USER_START,
        payload: user
    }
)

export const loginUserSuccess = (user) => (
    {
        type: LOGIN_USER_SUCCESS,
        payload: user
    }
)
export const loginUserError = (error) => ({
    type: LOGIN_USER_ERROR,

})

//logout user
export const logoutUserStart = () => ({
    type: LOGOUT_USER_START,
}
)

export const logoutUserSuccess = (data) => ({
    type: LOGOUT_USER_SUCCESS,
    payload: data
}
)
export const logoutUserError = (error) => ({
    type: LOGOUT_USER_ERROR,

})