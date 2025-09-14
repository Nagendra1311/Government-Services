import React, { useEffect, useState } from 'react'
import './Dashboard.css'
import { useSelector } from 'react-redux';
import dateFormat, { masks } from "dateformat";
import { detect } from 'detect-browser'
import { GrServices } from "react-icons/gr";
import Sidebar from '../../../components/Sidebar';
import { TbDeviceMobileStar } from "react-icons/tb";
import { PiUsersFour } from "react-icons/pi";
import { getServiceStart } from '../../../redux/actions/service.action';
import { getUserStart } from '../../../redux/actions/user.action';
import { getMobileStart } from '../../../redux/actions/mobile.action';


export default function Dashboard() {
    const loginuser = useSelector(state => state.user.loginUser)
    const services = useSelector(state => state.service.services);
    const allUsers = useSelector(state => state.user.allUsers)
    const allMobile = useSelector(state => state.mobile.allMobiles)


    useEffect(() => {

    }, [loginuser.name])
    const now = new Date();

    const todayDate = dateFormat(now, " dd mmm yyyy, h:MM:ss TT");
    const todayDay = dateFormat(now, " dddd");
    console.log(todayDate);

    const browser = detect();

    const [ip, setIp] = useState()

    const getIp = async () => {
        // Connect ipapi.co with fetch()
        const response = await fetch("https://ipapi.co/json/")
        const data = await response.json()
        // Set the IP address to the constant `ip`
        setIp(data.ip)
    }
    useEffect(() => {
        getServiceStart()
        getUserStart()
        getMobileStart()
        getIp()
    }, [])



    return (
        <>
            <div className='dashboard-container'>
                <div style={{ width: '25%' }}>
                    <Sidebar />
                </div>

                <div className='dashboard-item' style={{ width: '75%' }}>
                    <div className='dashboard-item-1'>
                        <div className='address'>
                            <h1>जिला महराजगंज </h1>
                            <h1>District Maharajganj</h1>
                            <h3>Anand Nagar, (Pharenda), Nautanwa,
                                Nichlaul(UP)</h3>
                            <h3>Phone: +91-9628960163, 8005403961</h3>
                        </div>
                        <div className='today'>
                            <div>
                                <span>Today Date :</span>
                                <div>{todayDate}</div>
                            </div>
                            <div>
                                <span>Today Day :</span>
                                <div>{todayDay}</div>
                            </div>
                            <div>
                                <span>Your IP :</span>
                                <div>{ip}</div>
                            </div>
                            <div>
                                <span>Your Browser</span>
                                <div>{browser.name}</div>
                            </div>
                            <div>
                                <span>Your Permission</span>
                                <div>Super Admin</div>
                            </div>

                        </div>
                    </div>
                    <div className="dashboard-card">
                        <div className='cardService' >
                            <GrServices size={70} />
                            <h4>Services</h4>
                            <h1> {services.length < 10 ? `0${services.length}` : `${services.length}`}  </h1>
                        </div>
                        <div className='cardService'>
                            <PiUsersFour size={70} />
                            <h4>Users</h4>
                            <h1> {allUsers.length < 10 ? `0${allUsers.length}` : `${allUsers.length}`} </h1>

                        </div>
                        <div className='cardService'>
                            <TbDeviceMobileStar size={70} />
                            <h4>Publics</h4>
                            <h1>{allMobile.length < 10 ? `0${allMobile.length}` : `${allMobile.length}`}</h1>

                        </div>
                        <div className='cardService'>
                            <GrServices size={70} />
                            <h4>Services</h4>
                            <h1>100</h1>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
