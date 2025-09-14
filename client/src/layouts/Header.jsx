import React from 'react'
import './Navbar.css'
import { SiFacebook } from "react-icons/si";
import { GrInstagram } from "react-icons/gr";
import { IoLogoYoutube } from "react-icons/io5";
import { AiFillTwitterCircle } from "react-icons/ai";
import { FaLinkedin } from "react-icons/fa";
import digitalIndai from '../Assests/digitalIndai.png'
import uplogo from '../Assests/uplogo.png'
import { Link, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import { useSelector } from 'react-redux';



export default function Header() {

    const loginuser = useSelector(state => state.user.loginUser)
    const location = useLocation();


    let check = location.pathname.includes(`${loginuser.status}`)


    return (
        <>
            {
                !check && <>
                    <div>
                        <div className='navbar-container'>
                            <div className='navbar-1 section'>
                                <div className='navbar-1-right'>
                                    <Link to='wwww.google.com' >उत्तर प्रदेश सरकार </Link>
                                    <Link to='0'>Government Of Uttar Pradesh</Link>

                                </div>
                                <div className='social-media'>
                                    <div> <FaLinkedin /></div>
                                    <div> <SiFacebook /></div>
                                    <div> <GrInstagram /></div>
                                    <div> <IoLogoYoutube /></div>
                                    <div> <AiFillTwitterCircle /></div>

                                </div>
                            </div>

                            <div className='navbar-2 section'>
                                <div>
                                    <div className='navbar-logo'>
                                        <img src={uplogo} alt="" width='100px' />
                                        <div>
                                            <h1>जिला महराजगंज </h1>
                                            <h1>District Maharajganj</h1>
                                        </div>
                                    </div>
                                </div>
                                <div className='digitalindia'>
                                    <img src={digitalIndai} alt="" width='95' />
                                </div>
                            </div>


                        </div>
                    </div>
                </>
            }
            <Navbar />

        </>
    )
}
