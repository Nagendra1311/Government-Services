import { ADD_SERVICE_ERROR, ADD_SERVICE_START, ADD_SERVICE_SUCCESS, DELETE_SERVICE_ERROR, DELETE_SERVICE_START, DELETE_SERVICE_SUCCESS, EDIT_SERVICE_ERROR, EDIT_SERVICE_START, EDIT_SERVICE_SUCCESS, GET_SERVICE_ERROR, GET_SERVICE_START, GET_SERVICE_SUCCESS } from "../constants/service.constant"

//get
export const getServiceStart = () => (
    {
        type: GET_SERVICE_START,
    }
)

export const getServiceSuccess = (data) => (
    {
        type: GET_SERVICE_SUCCESS,
        payload: data
    }
)
export const getServiceError = (error) => ({
    type: GET_SERVICE_ERROR,
    payload: error

})


// add Service
export const addServiceStart = (data) => (
    {
        type: ADD_SERVICE_START,
        payload: data
    }
)

export const addServiceSuccess = (data) => (
    {
        type: ADD_SERVICE_SUCCESS,
        payload: data
    }
)
export const addServiceError = (error) => ({
    type: ADD_SERVICE_ERROR,
    payload: error

})


// add Service
export const editServiceStart = (data) => (
    {
        type: EDIT_SERVICE_START,
        payload: data
    }
)

export const editServiceSuccess = (data) => (
    {
        type: EDIT_SERVICE_SUCCESS,
        payload: data
    }
)
export const editServiceError = (error) => ({
    type: EDIT_SERVICE_ERROR,
    payload: error

})

// delete Service

export const deleteServiceStart = (data) => (
    {
        type: DELETE_SERVICE_START,
        payload: data
    }
)

export const deleteServiceSuccess = (data, id) => (
    {
        type: DELETE_SERVICE_SUCCESS,
        payload: {
            data, id
        }
    }
)
export const deleteServiceError = (error) => ({
    type: DELETE_SERVICE_ERROR,
    payload: error

})