import { useState } from 'react';
import Slider from 'react-slick';
import { useNavigate } from 'react-router-dom'; 
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '../styles/slide.css'; 
import React from 'react';

export default function Slide() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate(); 

  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 10000,
    beforeChange: (_oldIndex: any, newIndex: React.SetStateAction<number>) => setCurrentSlide(newIndex),
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const slideContents = [
    {
      image: '../src/images/slide/1a.jpg',
      title: 'Welcome to Eat N Meet!',
      text: 'A revolutionary social platform connecting people through a love of food.',
      backgroundColor: '#F9C194',
    },
    {
      image: '../src/images/slide/2a.jpg',
      title: 'Join Events',
      text: 'Join events based on your interests, like Italian night, sushi party, or a picnic with global cuisine.',
      backgroundColor: '#F598B6',
    },
    {
      image: '../src/images/slide/3a.jpg',
      title: 'Host Guests',
      text: 'Host guests for home-cooked meals, enjoy new flavors, and make new friends.',
      backgroundColor: '#8EDAD9',
    },
    {
      image: '../src/images/slide/4a.jpg',
      title: 'Let\'s Get Started',
      text: 'Create an account, add your interests, and start exploring.',
      backgroundColor: '#8B9FE8',
    },
  ];

  const handleGetStartedClick = () => {
    navigate('/Register'); 
  };

  return (
    <div
      className="slider-background"
      style={{
        backgroundColor: slideContents[currentSlide].backgroundColor, 
      }}
    >
      <Slider {...settings}>
        {slideContents.map((slide, index) => (
          <div key={index} className="landing-container">
            <section className="onboarding-section">
              <div className="onboarding-image">
                <img src={slide.image} alt={slide.title} />
              </div>
              <div className="onboarding-text">
                <h1>{slide.title}</h1>
                <p>{slide.text}</p>
                {index === slideContents.length - 1 && (
                  <button className="onboarding-button" onClick={handleGetStartedClick}>
                    Lets Get Started
                  </button>
                )}
              </div>
            </section>
          </div>
        ))}
      </Slider>
    </div>
  );
}
