import { put, takeLatest } from 'redux-saga/effects'
import { addServiceError, deleteServiceError, editServiceError, getServiceError, getServiceStart, getServiceSuccess } from "../actions/service.action"
import { ADD_SERVICE_START, DELETE_SERVICE_START, EDIT_SERVICE_START, GET_SERVICE_START } from "../constants/service.constant"
import { addServiceToDatabase, deleteServiceFromDatabase, editServiceToDatabase, getServiceFromDatabase } from '../services/service.services'

export function* addServices({ payload }) {
    try {
        yield addServiceToDatabase(payload)
        yield put(getServiceStart())
    } catch (error) {
        yield put(addServiceError(error.message))

    }

}
export function* getService() {
    try {
        const result = yield getServiceFromDatabase()
        yield put(getServiceSuccess(result))
    } catch (error) {
        yield put(getServiceError(error))

    }
}

export function* editService({ payload }) {
    try {
        yield editServiceToDatabase(payload)
        yield put(getServiceStart())
    } catch (error) {
        yield put(editServiceError(error))
    }
}

export function* deleteService({ payload }) {
    try {
        yield deleteServiceFromDatabase(payload)
        yield put(getServiceStart())

    } catch (error) {

        yield put(deleteServiceError(error))
    }

}

export default function* service() {
    yield takeLatest(ADD_SERVICE_START, addServices)
    yield takeLatest(GET_SERVICE_START, getService)
    yield takeLatest(EDIT_SERVICE_START, editService)
    yield takeLatest(DELETE_SERVICE_START, deleteService)
}