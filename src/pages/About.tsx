import React from 'react'
import Nav from '../components/nav'
import Footer from '../components/footer'
import '../styles/about.css';

export default function About() {
  return (
    <>
    <Nav/>
    <div className="about-container">
    <div className='about-eatnmeet'>
          <h1 className="about-title-eat">About Our Company</h1>
          <p className="about-description">EatnMeet is your gateway to fun, food-filled adventures! It's an innovative platform that brings people together over their shared love for delicious meals and good company—without breaking the bank. Whether you're a foodie looking to meet new friends or just want to try something different, this app has you covered. Participants 18+ can dive into a world of events tailored to their tastes, from choosing cuisines and themes to exploring local hosts. Swap culinary tips, rate your experiences, snap and share foodie pics, and create unforgettable memories—all while making new connections over great food!</p> 
    </div>
    <div className='about-us'>
          <h1 className="about-title-us">About Us</h1>
          <div className='about-us-img'>
                    <img className='martine' src=''></img>
                    <img className='yael' src=''></img>
          </div>
          <p className='about-us-des'>Meet Martine and Yael, two 24-year-olds with a shared passion for meeting new friends and exploring the endless variety of flavors the culinary world has to offer. For them, every meal is an opportunity to connect with people, discover different cultures, and try out exciting new dishes and cuisines.</p>
          <p className='about-us-des'>They love stepping out of their comfort zones, whether it’s experimenting with exotic spices, tasting unique fusion recipes, or simply enjoying the heartwarming comfort of traditional homemade meals. Beyond the food, it’s the stories, laughter, and connections shared around the table that make every dining experience unforgettable.</p>
          <p className='about-us-des'>Martine and Yael believe that food isn’t just sustenance—it’s a way to bring people together, break barriers, and build lasting friendships. They are always on the lookout for the next event, the next dish, and the next friend to share it all with!</p>
    </div>
    </div>
    <div className="footer-About">
          <Footer/>
    </div>
    </>
  )
}
