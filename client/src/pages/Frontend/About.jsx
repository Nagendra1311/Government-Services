import React from 'react'

import aboutPhoto from '../../Assests/aboutPhoto.jpg'
export default function About() {
    return (
        <section id="about-item" className="section1">
            <div className="contact-hero-banner">
                <h1>#Know Us</h1>
                <p> Read all case studies about our products!</p>
            </div>
            <div className="d-flex justify-content-center m-auto my-4 gap-4">
                <div className='' style={{ width: '40%' }}>
                    <img src={aboutPhoto} width='100%' />
                </div>

                <div className="" style={{ width: '40%' }}>
                    <h1>Who we are ?</h1>
                    <span>lorLorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod
                        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
                        tur. Excepteur sint occaecat cupidatat non
                        proident, sunt in culpa qui officia deserunt mollit anim id est laborum.em
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quis, hic doloribus dolores recusandae
                        totam nemo eius sint omnis perferendis, nam nobis ipsum similique corporis. Voluptate perferendis
                        quo autem ab non.</span>
                    <br /><br />
                    <h5>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Animi dolor saepe ducimus sequi iste
                        suscipit, Neque, eligendi expedita!</h5>

                    <p className='bg-dark '>
                        <marquee className='text-light' >Lorem ipsum, dolor sit amet consectetur adipisicing
                            elit. Culpa sunt earum ipsa laborum corrupti
                            nisi, autem nam officiis </marquee>
                    </p>


                </div>

            </div>
        </section>
    )
}
