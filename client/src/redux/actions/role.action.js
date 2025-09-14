import { ADD_ROLE_ERROR, ADD_ROLE_START, ADD_ROLE_SUCCESS, DELETE_ROLE_ERROR, DELETE_ROLE_START, DELETE_ROLE_SUCCESS, GET_ROLE_ERROR, GET_ROLE_START, GET_ROLE_SUCCESS } from "../constants/role.constant"

//get
export const getRoleStart = () => (
    {
        type: GET_ROLE_START,
    }
)

export const getRoleSuccess = (data) => (
    {
        type: GET_ROLE_SUCCESS,
        payload: data
    }
)
export const getRoleError = (error) => ({
    type: GET_ROLE_ERROR,
    payload: error

})


// add role
export const addRoleStart = (data) => (
    {
        type: ADD_ROLE_START,
        payload: data
    }
)

export const addRoleSuccess = (data) => (
    {
        type: ADD_ROLE_SUCCESS,
        payload: data
    }
)
export const addRoleError = (error) => ({
    type: ADD_ROLE_ERROR,
    payload: error

})

// delete role

export const deleteRoleStart = (data, id) => (
    {
        type: DELETE_ROLE_START,
        payload: {
            data, id
        }
    }
)

export const deleteRoleSuccess = (data, id) => (
    {
        type: DELETE_ROLE_SUCCESS,
        payload: {
            data, id
        }
    }
)
export const deleteRoleError = (error) => ({
    type: DELETE_ROLE_ERROR,
    payload: error

})