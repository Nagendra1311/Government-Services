import axios from "axios";

const URL = 'http://localhost:8000';

export const addMobileToDatabase = async (data) => {
    console.log(data);
    try {
        return await axios.post(`${URL}/addMobile`, data)
    }
    catch (error) {
        console.log('Role data not send Properly', error.message);
    }
}

export const getMobileFromDatabase = async () => {
    try {
        const response = await axios.get(`${URL}/allMobile`)
        return (response.data);

    } catch (error) {

    }
}

export const deleteMobileFromDatabase = async (id) => {
    try {
        return await axios.delete(`${URL}/deleteMobile/${id}`)

    } catch (error) {
        console.log('Role data not delete Properly', error.message);

    }
}