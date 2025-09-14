import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { IoLocation } from "react-icons/io5";
import { FaCircle } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { RxCross2 } from "react-icons/rx";
import { getServiceStart } from '../../redux/actions/service.action';


export default function Services() {
    const dispatch = useDispatch();
    const services = useSelector(state => state.service.services);
    console.log(services);

    useEffect(() => {
        dispatch(getServiceStart())
        console.log('hiiii');
    }, [services.length])
    return (
        <div className='dashboard-container'>


            <div className='dashboard-item'>
                {/* <div className='role'> */}
                <h2> All Services are here !!</h2>

                {/* </div> */}

                {
                    services.length > 0 ? services.map((service, index) => (
                        <div className=" card w-75 m-auto mt-2 bg-light p-3 h-auto " key={index} >
                            <div className='d-flex justify-content-between  '>
                                <div><h3 className='m-0'>{service.name}</h3></div>
                                <div>Activity Code : {service.code}</div>
                            </div>
                            <p className=''>{service.component}</p>
                            <div className='d-flex justify-content-start flex-wrap gap-2 mt-2'>
                                <div className='border border-danger bg-success text-color text-light'><p>{service.workingUnder}</p></div>
                                <div className='border border-danger bg-success text-color text-light'><p>{service.type}</p></div>
                                <div className='border border-danger bg-success text-color text-light'><p>{service.government}</p></div>
                                <div className='border border-danger bg-danger text-color text-light'><p>Serve Adhikari</p></div>

                            </div>
                            <p> {service.shortDescription} </p>

                            <div className='d-flex justify-content-start flex-wrap gap-2 mt-2'>
                                <div className='border  bg-danger bg-gradient text-color text-light'><p><IoLocation />{service.village} </p></div>
                                <div className='border  bg-warning bg-gradient text-color text-light'><p>{service.district}</p></div>
                                <div className='border  bg-success text-color text-light'><p>Budget: &#x20b9; {service.budget}</p></div>
                                <div className='border  bg-info bg-gradient text-color text-light'><p>{service.area}</p></div>

                            </div>
                            <div className='d-flex justify-content-between align-items-center mt-2'>
                                <div><p className='text-success'>Posted on {service.date}</p></div>
                                <div><p className={service.status === 'Active' ? 'text-success' : 'text-danger'}> {service.status === 'Active' ? <FaCircle /> : <RxCross2 style={{ color: 'red' }} />} {service.status === 'Active' ? 'Active' : 'Close'}</p></div>
                                {/* <div>
                                    <Link to='/Admin/editservice/:id'>   <button className='btn btn-warning me-2'>Edit</button></Link>
                                    <button className='btn btn-danger '>Delete</button>
                                </div> */}
                            </div>

                        </div>
                    )) : <div className=" card w-75 m-auto mt-2 bg-light p-3 h-auto " > No Services </div>

                }



            </div>
        </div>
    )
}
