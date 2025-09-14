import axios from 'axios';

const URL = 'http://localhost:8000';

export const AdminUser = async (data) => {
    try {
        return await axios.post(`${URL}/admin`, data)
    } catch (error) {
        console.log(`not Send`);
    }
}

export const userRegister = async (data) => {
    let formData = new FormData();

    for (const key in data) {
        formData.append(key, data[key])
    }
    console.log(formData);

    try {
        await axios.post(`${URL}/register`, formData)
    } catch (error) {
        console.log(`not Send`, error.message);
    }
}
export const getAllUserFromApi = async () => {

    try {
        const allUser = await axios.get(`${URL}/allUser`)
        const response = await allUser
        return (response.data);

    } catch (error) {
        console.log(`APi is not working properly`, error);

    }
}

export const editUserToApi = async (payload) => {
    console.log(payload);
    let formData = new FormData();

    for (const key in payload) {
        formData.append(key, payload[key])
    }
    try {
        return await axios.put(`${URL}/edit/${payload._id}`, formData)
    } catch (error) {
        console.log(`User data edit not working in service file`, error.message);

    }
}

export const deleteUserFromDatabase = async (data) => {
    try {
        return await axios.delete(`${URL}/delete/${data._id}`)
    } catch (error) {
        console.log(`User Data is not Delete properly`, error.message);
    }
}


export const loginUserFromDatabase = async (user) => {
    try {
        const response = await axios.post(`${URL}/login`, user)
        // const data = await response.json();
        const data = response.data
        localStorage.setItem('token', data.token)
        return data

    } catch (error) {
        console.log(error);
    }

}