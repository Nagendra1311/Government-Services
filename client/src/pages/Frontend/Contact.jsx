import React from 'react'

import banner from '../../Assests/banner.png'
import { CiMap } from "react-icons/ci";
import { MdOutlineMarkEmailUnread } from "react-icons/md";
import { IoCallOutline } from "react-icons/io5";
import { CiClock2 } from "react-icons/ci";

export default function Contact() {
    return (
        <section id="contact-item" class="section1">
            <div class="contact-hero-banner">
                <h1>Let's_talk</h1>
                <p>LEAVE A MESSAGE we love to here for you !</p>
            </div>
            <div class="d-flex justify-content-center flex-wrap w-75 m-auto my-4">
                <div class="w-50">
                    <p className='fs-4'>GET IN TOUCH</p>
                    <p className='fs-3 fw-bold mx-0 mb-4'>Visit one of our agency locations or contact us today</p>
                    <h4>Head Office</h4>
                    <ul className='text-decoration-none p-0 fs-5'  >
                        <li className='text-dark d-flex align-items-center'>
                            <CiMap />

                            <p >357, Partawal Bazar, Maharajganj (UP)</p>
                        </li>
                        <li className='text-dark d-flex align-items-center'>
                            <MdOutlineMarkEmailUnread />
                            <p>sahajpotal@gmail.com</p>
                        </li>
                        <li className='text-dark d-flex align-items-center'>
                            <IoCallOutline />
                            <p>+91-9628961036, 80054403966</p>
                        </li>
                        <li className='text-dark d-flex align-items-center'>
                            <CiClock2 />
                            <p>Monday to Saturday 9:00 AM to 6:00PM</p>
                        </li>
                    </ul>
                </div>

                <div class="w-50 ">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d8233.100166872806!2d83.5877140562542!3d26.96776653354731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39915587ff09ae49%3A0xb98d3545a533b515!2z4KSq4KSw4KSk4KS14KS-4KSyIOCkrOCkvuClm-CkvuCksCwg4KSq4KSw4KSk4KS-4KS14KSyLCDgpIngpKTgpY3gpKTgpLAg4KSq4KWN4KSw4KSm4KWH4KS2IDI3MzMwMQ!5e0!3m2!1shi!2sin!4v1708973035556!5m2!1shi!2sin"
                        width='100%' height='100%' allowfullscreen="" loading="lazy"
                        referrerpolicy="no-referrer-when-downgrade"></iframe>
                </div>

            </div>
        </section>
    )
}
