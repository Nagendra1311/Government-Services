import { put, takeLatest } from 'redux-saga/effects'
import { ADD_USER_START, DELETE_USER_START, EDIT_USER_START, GET_USER_START, LOGIN_USER_START, LOGOUT_USER_START } from "../constants/user.constants";
import { deleteUserFromDatabase, editUserToApi, getAllUserFromApi, loginUserFromDatabase, userRegister } from '../services/user.services';
import { deleteUserError, editUserError, getUserStart, getUserSuccess, loginUserError, loginUserSuccess, logoutUserSuccess } from '../actions/user.action';


export function* addUser({ payload }) {

    try {
        yield userRegister(payload);
        yield put(getUserStart())
    } catch (error) {
        console.log(error);

    }
}

export function* getAllUser() {
    try {
        const result = yield getAllUserFromApi();
        yield put(getUserSuccess(result))
    } catch (error) {

    }
}

export function* userLogin({ payload }) {
    try {
        const result = yield loginUserFromDatabase(payload)
        yield put(loginUserSuccess(result.user))
    } catch (error) {
        yield put(loginUserError(error.message))


    }
}

export function* logOut() {
    yield put(logoutUserSuccess())
}

export function* editUsers({ payload }) {

    try {
        yield editUserToApi(payload)
        yield put(getUserStart())
    } catch (error) {
        yield put(editUserError(error))
    }
}

export function* deleteUser({ payload }) {
    try {
        yield deleteUserFromDatabase(payload)
        yield put(getUserStart())


    } catch (error) {
        yield put(deleteUserError(error.message))

    }
}

export function* user() {
    yield takeLatest(ADD_USER_START, addUser)
    yield takeLatest(GET_USER_START, getAllUser)
    yield takeLatest(EDIT_USER_START, editUsers)
    yield takeLatest(LOGIN_USER_START, userLogin)
    yield takeLatest(LOGOUT_USER_START, logOut)
    yield takeLatest(DELETE_USER_START, deleteUser)

}