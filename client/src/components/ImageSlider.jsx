import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./css/ImageSlider.css"; // Create this file for custom styles

import slide1 from '../Assests/slide1.jpeg'
import slide2 from '../Assests/slide2.jpg'
import slide3 from '../Assests/slide3.jpg'
import slide4 from '../Assests/slide4.jpg'

const ImageSlider = () => {
    const images = [
        slide1,
        slide2,
        slide3,
        slide4,
        slide1,
        slide2,
        slide3,
        // Add more image URLs here
    ];

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        cssEase: "linear",
        prevArrow: <div className="slick-prev">Previous</div>,
        nextArrow: <div className="slick-next">Next</div>,
    };

    return (

        <div className="image-slider">
            <Slider {...settings} className="image">
                {images.map((image, index) => (
                    <div key={index}>
                        <img src={image} alt={`Slide ${index}`} />
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default ImageSlider;
