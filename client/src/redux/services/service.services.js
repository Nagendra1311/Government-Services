import axios from "axios";

const URL = 'http://localhost:8000';

export const addServiceToDatabase = async (data) => {
    try {
        return await axios.post(`${URL}/service`, data)
    } catch (error) {
        console.log('Service data not send Properly', error.message);
    }
}

export const getServiceFromDatabase = async () => {
    try {
        const response = await axios.get(`${URL}/allservice`)
        return (response.data);
        // console.log(response.data);

    } catch (error) {

    }
}

export const editServiceToDatabase = async (data) => {
    try {
        return await axios.put(`${URL}/editservice/${data._id}`, data)
    } catch (error) {
        console.log('Service data not send Properly', error.message);
    }
}

export const deleteServiceFromDatabase = async (data) => {
    console.log(data._id);
    try {
        return await axios.delete(`${URL}/destroy/${data._id}`, data)

    } catch (error) {
        console.log('Service data not delete Properly', error.message);

    }
}