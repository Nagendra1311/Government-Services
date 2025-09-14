import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../../../components/Sidebar';
import { getRoleStart } from '../../../redux/actions/role.action';
import { editServiceStart } from '../../../redux/actions/service.action';

const initialState = { budget: 0, code: "", component: "", date: "", description: "", district: "", government: "", name: "", shortDescription: "", status: "", type: "", village: "", workingUnder: "" }

export default function EditService() {
    const services = useSelector(state => state.service.services)
    const allRoles = useSelector(state => state.role.allRoles)
    let { id } = useParams();
    const navigate = useNavigate()
    const dispatch = useDispatch()
    let [formData, setFormData] = useState(initialState)

    let { area, budget, code, component, date, description, district, government, name, shortDescription, status, type, village, workingUnder } = formData

    const inputChange = (e) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value
        }))
    }
    const submit = (e) => {
        e.preventDefault()
        console.log(formData);

        dispatch(editServiceStart(formData));

        setTimeout(() => {
            navigate(`/Admin/service`)
        }, 1000);

    }

    const getServiceById = () => {
        const service = services.find(service => service._id === id)
        console.log(service);
        if (service) {
            setFormData(service)
        } else {
            navigate('/Admin/service')
        }
    }

    useEffect(() => {
        if (id) {
            getServiceById()
        }
        dispatch(getRoleStart())
    }, [id])

    // console.log(allRoles);

    return (
        <>
            <div className='dashboard-container'>

                <div style={{ width: '25%' }}>
                    <Sidebar />
                </div>
                <div className="dashboard-item">
                    <div className="card service-add" >
                        <div className="card-header d-flex justify-content-between p-">
                            <h4 className='fw-bold text-success'> Edit Service</h4>
                            <Link to="/Admin/service" className='btn btn-primary button text-white'>Back</Link>
                        </div>
                        <div className="card-body">
                            <form onSubmit={submit}>
                                <div className="mb-3">
                                    <label htmlFor='code' className="form-label"> Activity Code</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder='Activity Code'
                                        id='code'
                                        name="code"
                                        value={code}
                                        onChange={inputChange} />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor='name' className="form-label"> Acitivity Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder='Acitivity Name'
                                        id='name'
                                        name="name"
                                        value={name}
                                        onChange={inputChange} />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor='workingUnder' className="form-label"> Under Service Working</label>
                                    <select
                                        type="text"
                                        className="form-control"
                                        id='workingUnder'
                                        name="workingUnder"
                                        value={workingUnder}
                                        onChange={inputChange}
                                    >
                                        <option value="" hidden>Select </option>
                                        {
                                            allRoles.length > 0 && allRoles.map((role, index) => (

                                                <option key={index} value={`${role.role}`}>{role.role}</option>

                                            ))
                                        }
                                    </select>

                                </div>
                                <div className="mb-3">
                                    <label htmlFor='component' className="form-label"> Scheme Component Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder='Scheme Component Name'
                                        id='component'
                                        name="component"
                                        value={component}
                                        onChange={inputChange} />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor='component' className="form-label"> Acvtivity Type</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder='Acvtivity Type'
                                        id='type'
                                        name="type"
                                        value={type}
                                        onChange={inputChange} />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor='shortDescription' className="form-label"> Activity Short Description</label>
                                    <textarea
                                        className="form-control"
                                        id='shortDescription'
                                        name="shortDescription"
                                        value={shortDescription}
                                        onChange={inputChange} rows={5} ></textarea>
                                </div><div className="mb-3">
                                    <label htmlFor='description' className="form-label"> Acitivty Description</label>
                                    <textarea
                                        className="form-control"
                                        id='description'
                                        name="description"
                                        value={description}
                                        onChange={inputChange} rows={10}></textarea>
                                </div>

                                <div className="mb-3">
                                    <label htmlFor='area' className="form-label"> Focus Area</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder='Activity Focus Area'
                                        id='area'
                                        name="area"
                                        value={area}
                                        onChange={inputChange} />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor='budget' className="form-label"> Total Budgets</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        placeholder='Total Budgets'
                                        id='budget'
                                        name="budget"
                                        value={budget}
                                        onChange={inputChange} />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor='status' className="form-label"> Activity Status</label>
                                    <select
                                        type="status"
                                        className="form-control"
                                        id='status'
                                        name="status"
                                        value={status}
                                        onChange={inputChange} >
                                        <option value="hidden"> Select Status</option>
                                        <option value="Active">Active</option>
                                        <option value="Close">Close</option>
                                    </select>
                                </div>
                                <div className="row">
                                    <div className="col-sm-6 d-grid">
                                        <button type='submit' className="btn btn-primary text-white" >{id ? "Update" : "Submit"}</button>
                                    </div>
                                    <div className="col-sm-6 d-grid">
                                        <button type='reset' className="btn btn-warning text-white">Reset</button>
                                    </div>
                                </div>
                            </form>

                        </div>
                    </div>

                </div>
                {/* </div>   */}

                {/* </div> */}
            </div >
        </>
    )
}
