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
      <Layout headerStyle={2} footerStyle={1} breadcrumbTitle="BI generation engine©"  >
        <section
          className="service-section p_relative centred bg-color-3 sec-pad"
          style={{ padding: "50px" }}
        >
          <div className="auto-container">
            <div className="sec-title">
              <span className="sub-title"><h1>Blitz Insights generation engine©</h1></span>
              <h2>With Detailed Explanation
              </h2>
              <p><h4>Our unique and proprietary “H-shaped BI insights generation engine©” allows us to offer the next step in insight-led decision-making process.</h4></p>
              <br />
              <p><h2>3 Answers you should know it !</h2></p>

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
                      src="/assets/animations/generationengine.mp4"
                      type="video/mp4"
                    />
                  </video>
                </div>
                </div>

            </div>
            </div>
        </section>

        {/* service-style-two end */}
        <section className="news-style-two blog-grid pt_30 pb_50">
                        <div className="auto-container">
                        <div className="sec-title centred mb_50">
              <span className="sub-title">
                <h1>DECISION MAKING</h1>
              </span>
              <h1>Look through the lenses of decision making!
              </h1>
            </div>
                            <div className="row clearfix">
                                <div className="col-lg-6 col-md-6 col-sm-6 news-block">
                                    <div className="news-block-two wow fadeInUp animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                        <div className="inner-box  p_relative pt-4">
                                            <figure className="image-box"><Link href="/our-works"><img src="/assets/expertise/desirable.webp"alt="" /></Link></figure>
                                            <div className="lower-content">
                                                <div className="inner">
                                                    {/* <span className="post-date">27 December</span> */}
                                                    <h1><Link href="/oexpertise">Desirable </Link></h1>
                                                    <p><h3>What is desirable from a user perspective?</h3></p>
                                                    <p>What is the value proposition for the users?<br/>
What pain points does it address?<br/>
How acceptable is it?<br/>
Does it support underlying business objectives?</p>
                                                    <div className="btn-box">
                                                        <Link href="/expertise" className="theme-btn-one">Read More</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6 col-sm-6 news-block">
                                    <div className="news-block-two wow fadeInUp animated" data-wow-delay="300ms" data-wow-duration="1500ms">
                                        <div className="inner-box  p_relative pt-4">
                                            <figure className="image-box p_relative pt--4"><Link href="/expertise"><img src="/assets/expertise/feasible.png" alt="" /></Link></figure>
                                            <div className="lower-content">
                                                <div className="inner">
                                                    {/* <span className="post-date">14 APRIL</span> */}
                                                    <h1><Link href="/expertise">Feasible</Link></h1>
                                                    <h3>What is feasible?</h3>
                                                    <p>Is the solution feasible for technology, resources, assets, legal, and partners?<br/>
How does it fits in data security and privacy requirements?<br/>
What are the legal and ethical constraints?<br/>
How does it integrates with present workflow?</p>
                                                    <div className="btn-box">
                                                        <Link href="/expertise" className="theme-btn-one">Read More</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="row clearfix">
                                <div className="col-lg-6 col-md-6 col-sm-6 news-block">
                                    <div className="news-block-two wow fadeInUp animated" data-wow-delay="600ms" data-wow-duration="1500ms">
                                        <div className="inner-box  p_relative pt-4">
                                            <figure className="image-box"><Link href="/expertise"><img src="/assets/expertise/viable.jpeg" alt="" /></Link></figure>
                                            <div className="lower-content">
                                                <div className="inner">
                                                    {/* <span className="post-date">13 APRIL</span> */}
                                                    <h1><Link href="/expertise">Viable</Link></h1>
                                                   <h3>What is viable from a business perspective?</h3>
                                                    <p>What is the business model?<br />
What are the cost benefits?<br />
Who all are playing?<br />
How does it depend on the evidence of effectiveness?</p>
                                                    <br />
                                                    <div className="btn-box">
                                                        <Link href="/expertise" className="theme-btn-one">Read More</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6 col-sm-6 news-block">
                                    <div className="news-block-two wow fadeInUp animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                        <div className="inner-box  p_relative pt-4">
                                            <figure className="image-box"><Link href="/expertise"><img src="/assets/expertise/effective.webp" alt="/" /></Link></figure>
                                            <div className="lower-content">
                                                <div className="inner">
                                                    {/* <span className="post-date">12 APRIL</span> */}
                                                    <h1><Link href="/expertise">Effective</Link></h1>
                                                   <h3>What is the intended benefit and how it impacts business?</h3>
                                                    <p>What is the intended use and benefit of the solution?<br/>
How measurable is the success or failure?<br/>
How much evidence is enough?<br/>
How do we measure post market effectiveness?</p>
                                                    <div className="btn-box">
                                                        <Link href="/expertise" className="theme-btn-one">Read More</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>  
                            </div>
                            </div>
                        </div>
                    </section>
      </Layout>
    </>
  );
}
