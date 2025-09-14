import React from 'react'
import ImageSlider from '../../components/ImageSlider'
import '../../css/Home.css'
import dm_photo from '../../Assests/dm-photo.jpg'
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { GiVanillaFlower } from "react-icons/gi";





export default function Home() {
    return (
        <div style={{ alignItems: "center", marginBottom: "20px" }}>
            <ImageSlider />

            {/* Hero Section */}
            <div className='hero section'>
                <div className='hero-left'>
                    <h1>This Website Helping Our Peoples</h1>

                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Temporibus quos, enim provident ut libero suscipit consequatur, unde eos labore sit placeat asperiores architecto accusantium vitae repellendus illum quidem sed delectus!</p>
                    <br />
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aliquid similique quos aut cupiditate asperiores sequi distinctio, facere architecto perspiciatis sapiente repudiandae nam iste nobis ipsa debitis dolore natus omnis voluptatibus!</p>
                    <br />
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aliquid similique quos aut cupiditate asperiores sequi distinctio, facere architecto perspiciatis sapiente repudiandae nam iste nobis ipsa debitis dolore natus omnis voluptatibus!</p>

                </div>
                <div className="hero-right">
                    <div className='dm-photo'>
                        <img src={dm_photo} alt="" />
                    </div>
                    <div className='dm-details'>
                        <h4>Mr. Amardeep Keshari IAS</h4>
                        <p>IAS Batch – 2021</p>
                        <p>Educational Qualification – M.Tech (Computer Science), IIT Bombay</p>
                        <div className='social'>
                            <span><FaFacebookF /></span>
                            <span><FaInstagram /></span>
                            <span><FaTwitter /></span>
                            <span><FaFacebookF /></span>
                        </div>

                    </div>
                </div>

            </div>
            {/* End Of Hero Section */}

            {/* Start Main the District nand Event ,News */}
            <div className="main-container section" >
                <div className='main'>
                    <div className='main-left'>
                        <div className='district'>
                            <h3>ABOUT THE DISTRICT</h3>
                            <p>The District Maharajganj came into existence on 2nd October, 1989. This District is situated at INDO NEPAL Border. Its boundaries touch Nepal Estate in north, Gorakhpur district in south, Padrauna district  in east and  Siddharth Nagar & Sant Kabir Nagar districts in west. Based on the census of 2011, the total population of this district is 26,85,292.</p>
                        </div>
                        <div className='district-1'>
                            <h3>AT A GLANCE </h3>
                        </div>
                        <ul>
                            <li><strong>Area: </strong>2590 Sq.Km.</li>
                            <li><strong>Population: </strong>34,44,000</li>
                            <li><strong>Language:  </strong>Hindi</li>
                            <li><strong>Male:  </strong>18,26,000</li>
                            <li><strong>Village:</strong> 662</li>
                            <li><strong>Female:  </strong>16,18,000</li>
                        </ul>
                    </div>
                    <div className="main-right">
                        <h5>What's New</h5>
                        <ul>
                            <li>Details for the arrangement of excise shops for the year 2024-25, District Maharajganj.</li>
                            <li>Rural Population Survey and Record Operation - Information.</li>
                            <li>Cyber Security Guidelines for Govt Employees.</li>
                            <li>Details for the arrangement of excise shops for the year 2024-25, District Maharajganj.</li>
                            <li>Rural Population Survey and Record Operation - Information.</li>
                            <li>Cyber Security Guidelines for Govt Employees.</li>
                        </ul>


                    </div>
                </div>
            </div>

            {/* End Main the District nand Event ,News */}

            {/* Start counting village , block etc */}
            <div className='section'>


                <div className="counting-area ">
                    <div className="counting">
                        <div className='counting-1'>
                            <span><GiVanillaFlower /></span>
                        </div>
                        <div>
                            <h1>6</h1>
                            <p>Tahsil</p>
                        </div>
                    </div>
                    <div className="counting">
                        <div className='counting-1'>
                            <span><GiVanillaFlower /></span>
                        </div>
                        <div>
                            <h1>826</h1>
                            <p>Block</p>
                        </div>


                    </div>
                    <div className='counting'>
                        <div className='counting-1'>
                            <span><GiVanillaFlower /></span>
                        </div>

                        <div>
                            <h1>54,640</h1>
                            <p>Panchayat-Bhawan</p>
                        </div>
                    </div>
                    <div className="counting">
                        <div className='counting-1'>
                            <span><GiVanillaFlower /></span>
                        </div>
                        <div>
                            <h1>59,256</h1>
                            <p>Villages</p>
                        </div>

                    </div>
                </div>
            </div>

            {/* End counting village , block etc */}


        </div>
    )
}
