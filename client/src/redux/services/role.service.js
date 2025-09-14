import axios from "axios";

const URL = 'http://localhost:8000';

export const addRoleToDatabase = async (data) => {
    try {
        return await axios.post(`${URL}/role`, data)
    }
    catch (error) {
        console.log('Role data not send Properly', error.message);
    }
}

export const getRoleFromDatabase = async () => {
    try {
        const response = await axios.get(`${URL}/allrole`)
        return (response.data);

    } catch (error) {

    }
}

export const deleteRoleFromDatabase = async (data) => {
    console.log(data.id);
    try {
        return await axios.delete(`${URL}/${data.id}`, data)

    } catch (error) {
        console.log('Role data not delete Properly', error.message);

    }
}