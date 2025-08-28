"use client";
import VideoPopup from "../components/elements/VideoPopup";
import CounterUp from "../components/elements/CounterUp";
import Layout from "../components/layout/Layout";
import TestimonialSlider0 from "../components/slider/TestimonialSlider0";
import AwardSlider1 from "../components/slider/AwardSlider1";
import Link from "next/link";
import ReactCurvedText from "react-curved-text";
import ModalVideo from "react-modal-video";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useState, useEffect } from "react";
import "swiper/swiper-bundle.css";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "../main.css";
import "../cards.css";
import RootLayout from '../RootLayout';

export default function Home() {
  const [isOpen, setOpen] = useState(false);
  const [slidesToShow, setSlidesToShow] = useState(4);
  const [isActive, setIsActive] = useState({
    status: false,
    key: 1,
  });
  const swiperOptions = {
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    spaceBetween: 30,
  };
  useEffect(() => {
    // Adjust slidesToShow based on screen width
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSlidesToShow(2); // For mobile view, show 1 slide at a time
      } else if (window.innerWidth < 992) {
        setSlidesToShow(2); // For tablet view, show 2 slides at a time
      } else {
        setSlidesToShow(4); // For desktop view, show 4 slides at a time
      }
    };

    // Initial call to set initial slidesToShow based on screen width
    handleResize();

    // Attach event listener for window resize
    window.addEventListener("resize", handleResize);

    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  const sliderSettings = {
    infinite: true,
    speed: 300,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    autoplay: true,
    // autoplaySpeed: 1000,
  };
  const handleToggle = (key) => {
    if (isActive.key === key) {
      setIsActive({
        status: false,
      });
    } else {
      setIsActive({
        status: true,
        key,
      });
    }
  };
  const swiperOptions1 = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 1,
    spaceBetween: 30,
    // autoplay: {
    //   delay: 3000,
    //   disableOnInteraction: false,
    // },
    loop: true,

    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  

    // Pagination
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },

    breakpoints: {
      320: {
        slidesPerView: 1,
        // spaceBetween: 30,
      },
      575: {
        slidesPerView: 1,
        // spaceBetween: 30,
      },
      767: {
        slidesPerView: 2,
        // spaceBetween: 30,
      },
      991: {
        slidesPerView: 2,
        // spaceBetween: 30,
      },
      1199: {
        slidesPerView: 1,
        // spaceBetween: 30,
      },
      1350: {
        slidesPerView: 1,
        // spaceBetween: 30,
      },
    },
  };
  return (
    <>
     <RootLayout
            title="Why Us | Custom eLearning Services Company - Blitz Learning Technologies"
            description="Transform your team with Blitz Learning service- your go-to custom eLearning solutions company. Elevate skills and efficiency with tailored courses."
        >
            {/* Content of the page */}
        </RootLayout>
      <Layout headerStyle={2} footerStyle={1} breadcrumbTitle="BI growth engine©">
        <section
          className="service-section p_relative centred bg-color-3 sec-pad"
          style={{ padding: "50px" }}
        >
          <div className="auto-container">
            <div className="sec-title">
              <span className="sub-title"><h1>“Discovery to Growth to Scale” </h1></span>
              <p><h1></h1></p>
              <br />
              <p><h2>By leveraging our team, process, and unique business model we help brands build and scale a business while avoiding 
                the same pitfalls that so many companies before them hit.</h2></p>
            </div>
            </div>
          
        </section>

        {/* service-style-two end */}
        <section className="about-sections p_relative pt-4">
          <div className="auto-container">
            <div className="sec-title" >
              <span className="sub-title">
                <h1>Step 1: Identify roadblocks</h1>
              </span>
              <p><h4>Most of the brands get dragged back in growth because they are unable to device a sound growth model. Most often they fail to properly:<br/>
•	Assess market needs<br/>
•	Device a competitive pricing model<br/>
•	Identify bad decision before it’s too late<br/>
•	Fueling strategic growth with right financing </h4>
</p><br/><br/>
<span className="sub-title">
                <h1>Step 2: Remain viable</h1>
              </span>
<p><h4>
Brands spend millions of dollars on their companies to remain viable, but desired results vary a lot.
 Investment decisions take a lot of research and strategic thinking and BI helps you in avoiding two investment pitfalls:<br/>
•	Over-investing in strengths <br/>
•	Under-investing in weaknesses<br/><br/>
Oversight in investments may lead you down to the path of misalignment and eventual collapse.
 Our proven growth engine brings all functional areas into alignment at the company’s proper stage. 
 Our approach to consulting is based on a “Discovery to Growth to Scale” playbook that we developed to streamline our services and accelerate growth for clients.
</h4></p><br/>
            </div>
            <div className="row clearfix">
                  <img src="/assets/expertise/Reasons companies fail.png" 
                                className="img-fluid"
                              ></img>
              </div>
            </div>
        </section>

<section className="about-sections p_relative pt-4">
              <div className="auto-container">
            <div className="sec-title" >
              <span className="sub-title">
               <p> <h2>The Discovery to Growth to Scale playbook is a set of agile methodologies intended to bring brands into alignment and optimize the company for accelerated growth. 
                   </h2></p>
              </span>
              <p><h3>Methodologies within the playbook are deployed based on a roadmap that reflects the changing needs of a company as it grows.
             The roadmap is broken down into four stages of company maturity, and five categories of company disciplines.</h3></p><br/>
            </div>
            <div className="row clearfix">
                <div className="col-lg-12 col-md-6 col-sm-12 service-block">
                  <video
                    className="image-services"
                    loop
                    muted
                    autoPlay
                    playsInline
                    preload="false"
                  // style={{ width: '300px', height: '200px' }}
                  >
                    <source
                      src="/assets/animations/stagesanddiscipline.mp4"
                      type="video/mp4"
                    />
                  </video>
                </div>
                </div>
            </div>
        </section>
        <section className="about-sections p_relative pt-4">
              <div className="auto-container">
            <div className="sec-title" >
              <span className="sub-title">
               <p><h1>Growth challenges that brands face </h1></p>
              </span>
              <p><h3>Most common problem faced by many brands is the incorrect mapping of business discipline with state of progress.
                 It happens mostly because companies start focusing only on strengths neglecting their weaknesses. </h3></p><br/>
                 <div className="row clearfix">
                  <img src="/assets/expertise/Disciplines.png" 
                                className="img-fluid"
                              ></img>
              </div>
            </div>
            </div>
            </section>

            <section className="about-sections p_relative pt-4">
              <div className="auto-container">
            <div className="sec-title" >
              <span className="sub-title">
               <p><h1>BI growth engine© helps you scale</h1></p>
              </span><br/>
              <p><h4>BI's Growth Engine offers a flexible and insightful approach to align different brand strategies, ensuring harmony between company and stakeholder interests. 
                It provides a deterministic path to value by delivering the best ideas at the right time, optimized for outcomes. 
                By focusing on both strengths and weaknesses, the approach begins with a baseline alignment stage, guiding clients from dislocation to alignment and accelerating growth. </h4></p><br/>
                 <div className="row clearfix">
                 <div className="col-lg-12 col-md-12 col-sm-12 service-block">
                  <img src="/assets/expertise/helpstogrow.png" 
                                className="img-fluid"
                              ></img>
              </div>
              </div>
            </div>
            </div>
            </section>
        
      </Layout>
    </>
  );
}
