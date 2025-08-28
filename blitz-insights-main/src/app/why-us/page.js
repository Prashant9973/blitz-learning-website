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
      <Layout headerStyle={2} footerStyle={1} breadcrumbTitle="Why Us">
       

        <section
          className="service-section p_relative centred bg-color-1 sec-pad"
          style={{ padding: "50px" }}
        >
          <div className="auto-container">
            <div className="sec-title mb_30">
              <span className="sub-title"><h1>Why choose US?</h1></span>
              <h1>
              "Unlock the Power of Data for Unmatched Growth and Success."
              </h1>
            </div>
            </div>
          <div className="auto-container">
            <Swiper {...swiperOptions1} className="theme_carousel owl-theme">
              <SwiperSlide className="slide ">
                <div class="boxesContainer">
                  <div class="cardBox">
                    <div class="card">
                      <div class="front custom-card-image" style={{ backgroundImage: 'url(/assets/why-us/business-understanding.jpg)' }}>
                      <img
                                className="icon-02"
                                src="/assets/why-us/crisp-business-understanding.png"
                              ></img>
                           
                        <h3 className="text-white" >Data Analysis</h3>
                      </div>
                      <div class="back bg-dark ">
                       
                        <p className="text-white"> We specialize in providing comprehensive data analysis services tailored for market research.
                        Our expertise helps businesses navigate the complexities of the market, make informed decisions, and drive growth.</p>
                      
                      </div>
                    </div>
                  </div>

                  <div class="cardBox">
                    <div class="card">
                      <div class="front custom-card-image" style={{ backgroundImage: 'url(/assets/why-us/measurable-cost-advantage.jpg)' }}>
                     
                              <img
                                className="icon-02"
                                src="/assets/why-us/measurable cost advantage (2).png"
                              ></img>
                        <h3 className="text-white"> Market Insights</h3>
                      </div>
                      <div class="back bg-dark">
                      
                        <p className="text-white">We excel in delivering comprehensive market insights that empower businesses to thrive and innovate.</p>
                      
                      </div>
                    </div>
                  </div>

                  <div class="cardBox">
                    <div class="card">
                      <div class="front custom-card-image" style={{ backgroundImage: 'url(/assets/why-us/heigh-Quality.jpg)' }}>
                              <img
                                className="icon-02"
                                src="/assets/why-us/heigh reliability.png"
                              ></img>
                        <h3 className="text-white">Efficiency</h3>
                      </div>
                      <div class="back bg-dark">
                        <p className="text-white"> Our hardworks strength provids us efficient solutions that help businesses enhance their performance and achieve their strategic goals.</p>
                      </div>
                    </div>
                  </div>

                </div>
               </SwiperSlide>

              <SwiperSlide className="slide">
              <div class="boxesContainer">
                  <div class="cardBox">
                    <div class="card">
                      <div class="front custom-card-image" style={{ backgroundImage: 'url(/assets/why-us/global-delivery.jpg)' }}>
                      <img
                                className="icon-02"
                                src="/assets/why-us/global delivery (1).png"
                              ></img>
                           
                        <h3 className="text-white">Customer Aquisition</h3>
                      </div>
                      <div class="back bg-dark ">
                       
                        <p className="text-white"> Our experts are specialize in crafting and executing comprehensive customer acquisition plans that help businesses expand their customer base and achieve long-term success.</p>
                      </div>
                    </div>
                  </div>

                  <div class="cardBox">
                    <div class="card">
                      <div class="front custom-card-image" style={{ backgroundImage: 'url(/assets/why-us/growth-record.jpg)' }}>
                     
                      <img
                                className="icon-02"
                                src="/assets/why-us/Proven growth record2.png"
                              ></img>
                        <h3 className="text-white">Visual Data Enhancement</h3>
                      </div>
                      <div class="back bg-dark">
                      
                        <p className="text-white">we specialize in creating powerful data visualizations that help businesses comprehend and communicate their insights effectively.</p>
                      
                      </div>
                    </div>
                  </div>

                  <div class="cardBox">
                    <div class="card">
                      <div class="front custom-card-image" style={{ backgroundImage: 'url(/assets/why-us/crediblity.jpg)' }}>
                      <img
                                className="icon-02"
                                src="/assets/why-us/high credibility.png"
                              ></img>
                        <h3 className="text-white">Intelligence Based Insights</h3>
                      </div>
                      <div class="back bg-dark">
                        <p className="text-white">At Blitz-Insights, we harness the power of intelligence-based insights to propel your business toward growth.</p>
                      </div>
                    </div>
                  </div>

                </div>
              </SwiperSlide>
             
            </Swiper>
          </div>
          <div className="swiper-button-next" id="next"></div>
      <div className="swiper-button-prev" id="prev"></div>
        </section>

        {/* service-style-two end */}
        <section className="about-sections p_relative pb-0 mt-5">
          <div className="auto-container">
            <div className="sec-title centred mb_50">
              <span className="sub-title">
                <h1>OUR APPROACH</h1>
              </span>
              <h2>We Are Here To Ease
              The Market Research Obstacles!
              </h2>
              <p><h3>The choice is in your hands: Where do you go to get an advice and where you purchase products?!!</h3></p>
            </div>
            <div className="row clearfix">
              <div className="col-lg-4 col-md-12 col-sm-12 image-column">
                <div className="image_block_one">
                  <div className="image-box">
                  <img
                                src="/assets/images/whyus/obstacles.jpeg" 
                                className="img-fluid"
                              ></img>
                  </div>
                </div>
              </div>
              <div className="col-lg-8 col-md-12 col-sm-12 content-column">
                <div className="content_block_one">
                  <div className="content-box p_relative ml_30">
                    <p className="content-1 mb-3">
                      <span class="bold-text"><h4>Resources :</h4></span> Discover a wealth of knowledge with Company Blitz Insights.
                       Our resources include Whitepapers, Insightful Blogs, eBooks & Collateral, and engaging Video & Demos.
                       Designed to equip you with the latest industry trends and in-depth analysis,
                        our materials provide valuable insights to help you stay ahead of the competition and make informed business decisions.
                    </p>

                    <p className="content-1 mb-3">
                      <span class="bold-text"><h4>On Time Services :</h4></span> At Blitz Insights, we pride ourselves on delivering timely and precise insights that 
                      drive strategic decisions. Our comprehensive suite of services includes Brand & Customer Insights, Market & Competitive Insights, 
                      Win/Loss Insights, and Social Media Insights. With our commitment to punctuality and accuracy, you can trust us to provide the information 
                      you need, exactly when you need it.</p>

                    <p className="content-1 mb-3">
                      <span class="bold-text"><h4>Expertise :</h4></span> Harness the power of expertise with Company Blitz Insights. Our BI Insights Generation Engine and 
                      BI Growth Engine provide cutting-edge analytics, while our deep market expertise and understanding offer unparalleled perspectives. 
                      Equip your business with the insights needed to drive growth, innovate, and stay ahead in a competitive landscape.
                    </p>

                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </section>
        <ModalVideo
          channel="youtube"
          autoplay
          isOpen={isOpen}
          videoId="vfhzo499OeA"
          onClose={() => setOpen(false)}
        />
      </Layout>
    </>
  );
}
