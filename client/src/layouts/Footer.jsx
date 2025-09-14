import React from 'react'
import './Footer.css'
import app from '../Assests/app.jpg'
import play from '../Assests/play.jpg'
import digitalindia from '../Assests/digitalIndai.png'
import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Footer() {
    const loginuser = useSelector(state => state.user.loginUser)

    const location = useLocation();
    let check = location.pathname.includes(`${loginuser.status}`)

    const externalweb = () => {
        alert("Are to really open external websites")
    }
    return (
        <>
            {
                !check && <>
                    <div className='container-footer'>
                        <h1>Sarkari Yojna</h1>
                        <div className='footer'>
                            <div className="col1">
                                <div className="footer-logo">
                                    <img src={digitalindia} width='95px' alt="" />
                                </div>
                                <h4>GET IN TOUCH</h4>
                                <p><strong>Address:</strong> Anand Nagar, (Pharenda), Nautanwa, </p>
                                <p>Nichlaul, Maharajganj Sadar (UP)</p>
                                <p><strong>Phone:</strong> +91-9628960163, 8005403961</p>
                                <p><strong>Hours:</strong> 10:00-18:00, Mon-Sat</p>
                            </div>

                            <div className="col-2">
                                <h4> Important Links</h4>
                                <p onClick={externalweb}><Link to='https://fcs.up.gov.in/' target='blank'>Food and Civil Supplies</Link></p>
                                <p onClick={externalweb}><Link to='https://www.up-health.in/hi/' target='blank'>Medical Health & Family Welfare</Link></p>
                                <p onClick={externalweb}><Link to='https://panchayatiraj.up.nic.in/' target='blank'> Panchayati Raj</Link></p>
                                <p onClick={externalweb}><Link to='https://upbhulekh.gov.in/' target='blank'>Bhulekh</Link></p>
                                <p onClick={externalweb}><Link to='https://mahilakalyan.up.nic.in/' target='blank'>Women and Child Development</Link></p>

                            </div>

                            <div className="col-3">
                                <h4>Install App</h4>
                                <p>From App Store or Google Play</p>
                                <div className="app-play">
                                    <div><img src={app} alt="" /></div>
                                    <div><img src={play} alt="" /></div>
                                </div>
                            </div>


                        </div>
                        <div className='footer-buttom' >
                            <p>
                                Content Owned by District Administration
                            </p>
                            <p>© District Maharajganj , Uttar Pradesh , Developed And Hosted By National Informatics Centre,</p>
                            <p>
                                Ministry Of Electronics & Information Technology, Government Of India</p>
                        </div>
                    </div >
                </>
            }
        </>
    )
}
