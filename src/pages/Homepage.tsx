import React from 'react';
import Slide from '../components/slide';
import Nav from '../components/nav';
import Footer from '../components/footer';
import EventList from '../components/eventsList';



export default function Homepage() {
  return (
    <>

    <Nav/>
    <Slide/>
    <EventList/>
    <div className="footer-home">
    <Footer/>
    </div>

    </>
  )
}

