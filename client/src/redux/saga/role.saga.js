import { put, takeLatest } from "redux-saga/effects";
import { ADD_ROLE_START, DELETE_ROLE_START, GET_ROLE_START } from "../constants/role.constant";
import { addRoleToDatabase, deleteRoleFromDatabase, getRoleFromDatabase } from "../services/role.service";
import { addRoleError, deleteRoleError, getRoleError, getRoleStart, getRoleSuccess } from "../actions/role.action";

export function* addRoles({ payload }) {
    try {
        yield addRoleToDatabase(payload)
        yield put(getRoleStart())
    } catch (error) {
        yield put(addRoleError(error.message))

    }

}
export function* getAllRoles() {

    try {
        const result = yield getRoleFromDatabase()
        yield put(getRoleSuccess(result))
    } catch (error) {
        yield put(getRoleError(error))

    }
}

export function* deleteRoles({ payload }) {
    console.log(payload);
    try {
        yield deleteRoleFromDatabase(payload)
        yield put(getRoleStart())

    } catch (error) {

        yield put(deleteRoleError(error))
    }

}

export default function* role() {
    yield takeLatest(ADD_ROLE_START, addRoles)
    yield takeLatest(GET_ROLE_START, getAllRoles)
    yield takeLatest(DELETE_ROLE_START, deleteRoles)
}