import { all, fork } from "redux-saga/effects";
import { user } from "./user.saga";
import role from "./role.saga";
import service from "./service.saga";
import mobile from "./mobile.saga";


export function* root() {
    yield all([
        fork(user),
        fork(role),
        fork(service),
        fork(mobile),
    ])
} 