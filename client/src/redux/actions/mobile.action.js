import { ADD_MOBILE_ERROR, ADD_MOBILE_START, ADD_MOBILE_SUCCESS, DELETE_MOBILE_ERROR, DELETE_MOBILE_START, DELETE_MOBILE_SUCCESS, GET_MOBILE_ERROR, GET_MOBILE_START, GET_MOBILE_SUCCESS } from "../constants/mobile.constant"

//get
export const getMobileStart = () => (
    {
        type: GET_MOBILE_START,
    }
)

export const getMobileSuccess = (data) => (
    {
        type: GET_MOBILE_SUCCESS,
        payload: data
    }
)
export const getMobileError = (error) => ({
    type: GET_MOBILE_ERROR,
    payload: error

})


// add Mobile
export const addMobileStart = (data) => (
    {
        type: ADD_MOBILE_START,
        payload: data
    }
)

export const addMobileSuccess = (data) => (
    {
        type: ADD_MOBILE_SUCCESS,
        payload: data
    }
)
export const addMobileError = (error) => ({
    type: ADD_MOBILE_ERROR,
    payload: error

})

// delete Mobile

export const deleteMobileStart = (id) => (
    {
        type: DELETE_MOBILE_START,
        payload: id

    }
)

export const deleteMobileSuccess = (data, id) => (
    {
        type: DELETE_MOBILE_SUCCESS,
        payload: id
    }
)
export const deleteMobileError = (error) => ({
    type: DELETE_MOBILE_ERROR,
    payload: error

})