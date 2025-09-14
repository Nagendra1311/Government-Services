import { put, takeLatest } from "redux-saga/effects";
import { ADD_MOBILE_START, DELETE_MOBILE_START, GET_MOBILE_START } from "../constants/mobile.constant";
import { addMobileToDatabase, deleteMobileFromDatabase, getMobileFromDatabase } from "../services/mobile.service";
import { addMobileError, deleteMobileError, getMobileError, getMobileStart, getMobileSuccess } from "../actions/mobile.action";

export function* addMobile({ payload }) {
    try {
        yield addMobileToDatabase(payload)
        yield put(getMobileStart())
    } catch (error) {
        yield put(addMobileError(error.message))

    }

}
export function* getAllMobile() {

    try {
        const result = yield getMobileFromDatabase()
        yield put(getMobileSuccess(result))
    } catch (error) {
        yield put(getMobileError(error))

    }
}

export function* deleteMobile({ payload }) {
    try {
        yield deleteMobileFromDatabase(payload)
        yield put(getMobileStart())

    } catch (error) {

        yield put(deleteMobileError(error))
    }

}

export default function* mobile() {
    yield takeLatest(ADD_MOBILE_START, addMobile)
    yield takeLatest(GET_MOBILE_START, getAllMobile)
    yield takeLatest(DELETE_MOBILE_START, deleteMobile)
}