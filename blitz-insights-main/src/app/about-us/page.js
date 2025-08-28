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
import RootLayout from '../RootLayout';
import "../main.css";
import $ from 'jquery';

import "../about.css";
export default function Home() {
  const [isOpen, setOpen] = useState(false);
  const [slidesToShow, setSlidesToShow] = useState(4);
  const [isActive, setIsActive] = useState({
    status: false,
    key: 1,
  });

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

  useEffect(() => {
    // The provided JavaScript code for the process animation
    var process = $('.process');
    var canvas = document.getElementById('canvas');
    var ctx = canvas.getContext('2d');
  
    var SECTION_WIDTH = 200;
  
    var sections = [];
    var create = function(start) {
      var section = {
        start: start,
        width: SECTION_WIDTH,
        height: 45,
        hMax: 35,
        hMod: 0,
        progress: 0,
        dot: {
          x: 0,
          y: 0
        }
      };
      section.end = section.start + section.width;
      section.dot.x = section.start + section.width/2;
      section.dot.y = section.height;
      sections.push(section);
    };
  
    var draw = function(s) {
      var wMod = s.width * 0.3;
      ctx.beginPath();
      ctx.moveTo(s.start, s.height);
      ctx.bezierCurveTo(
        s.start+wMod, s.height,
        s.start+wMod, s.height - s.hMod,
        s.start + s.width/2, s.height - s.hMod
      );
      ctx.bezierCurveTo(
        s.end-wMod, s.height - s.hMod,
        s.end-wMod, s.height,
        s.end, s.height
      );
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'black';
      ctx.stroke();
      
      ctx.beginPath();
      ctx.fillStyle = 'black';
      ctx.arc(s.dot.x, s.dot.y, 8, 0, Math.PI * 2);
      ctx.fill();
    };
  
    function quad(progress) {
      return Math.pow(progress, 2);
    }
    function makeEaseOut(delta) { 
      return function(progress) {
        return 1 - delta(1 - progress);
      }
    }
    var quadOut = makeEaseOut(quad);
  
    var bend = function(s) {
      if(s.progress < s.hMax) {
        var delta = quadOut(s.progress/s.hMax);
        s.hMod = s.hMax*delta;
        s.dot.y = s.height - s.hMax*delta;
        s.progress++;
      }
    };
    var reset = function(s) {
      if(s.progress > 0) {
        var delta = quadOut(s.progress/s.hMax);
        s.hMod = s.hMax*delta;
        s.dot.y = s.height - s.hMax*delta;
        s.progress -= 2;
      } else {
        s.hMod = 0;
        s.dot.y = s.height;
        s.progress = 0;
      }
    };
  
    var currentSection = 0;
    process.on('mousemove', function(event) {
      var section = Math.floor((event.clientX - process.offset().left) / SECTION_WIDTH);
      currentSection = section;
      process.find('.active').removeClass('active');
      process.find('li').eq(section).addClass('active');
    });
  
    create(0);
    create(200);
    create(400);
    create(600);
  
    var loop = function() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      sections.forEach(function(s, index) {
        if(currentSection === index) {
          bend(s);
        } else {
          reset(s);
        }
        draw(s);
      });
      
      window.requestAnimationFrame(loop);
    };
    loop();
  }, []);

  const sliderSettings = {
    infinite: true,
    speed: 300,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    autoplay: true, // Enable autoplay
    autoplaySpeed: 1000, // Set autoplay speed in milliseconds (e.g., 3000ms = 3 seconds)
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

  return (
    <>
     <RootLayout
            title="About Us | Custom eLearning Services Company - Blitz Learning Technologies"
            description="Transform your team with Blitz Learning service- your go-to custom eLearning solutions company. Elevate skills and efficiency with tailored courses."
        >
            {/* Content of the page */}
        </RootLayout>
      <Layout headerStyle={2} footerStyle={1} breadcrumbTitle="About Us">
        {/* about-section */}
        
        <section className="about-sections p_relative pb-0 pt-4">
          <div className="auto-container">
            <div className="row clearfix">
              <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                <div className="image_block_one">
                  <div className="image-box">
                    
                      <img
                        src="/assets/images/about/Ithume.jpg"
                      
                      />
                    
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                <div className="content_block_one">
                  <div className="content-box p_relative ml_30">
                    <div className="sec-title mb-1">
                      <span className="sub-title">
                       <h1>About Blitz Insights </h1>
                      </span>
                      
                    </div>
                    <div className="text mb_35">
                      <p>
                      We enable our clients to achieve their strategic goals by making decisions which are driven by insights and intelligence.
                       We help you respond to market dynamics and conclusively grab opportunities. Our research aids you to respond decisively to market change by applying insights to any aspect of your business.
                        We are always there for you – be it a quick-turn project or long-term partnership.
                      </p>
                      <p className="mt-2">
                      Blitz Insights infrastructure is comparable to the best in the industry. Engaging with clients across multiple sectors, 
                      with an array of packaged and customized offerings, Blitz Insights focuses on innovation and value addition, to help you make insightful decisions.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        <section className="about-sections p_relative bg-color-1 pb-0 pt-1">
          <div className="auto-container">
            <div className="row clearfix">
              
              <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                <div className="content_block_one">
                  <div className="content-box p_relative ml_15">
                    <div className="sec-title mb-1">
                      <span className="sub-title centered">
                      <h1>Know More About Us</h1>
                      </span>
                      
                    </div>
                    <div className="text mb_45">
                      <h4>
                      3 things you should know to get started with us
                      </h4>
                     
                    </div>
                    <div className="inner-box mb_15">
                      
                     
                      <ul class="live1">
                    <li>
                    
                    What's our founder's Goal?
                     
                    </li>
                    <li>
                    What all we Provide?
                    </li>
                    <li>
                    What's our Operating Model?
                    </li>
                    
                  </ul>
</div>
                  
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-6 col-sm-12 service-block">
              <div className="content_block_one">
              <video
                    className="image-services"
                    loop
                    muted
                    autoPlay
                    playsInline
                    preload="false"
                 // style={{ width: '650px', height: '500px' }}
                  >
                    <source
                      src="/assets/animations/about.mp4"
                      type="video/mp4"
                    />
                  </video><br/><br/>
              </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-sections p_relative pb-0 pt-4">
          <div className="auto-container">
            <div className="row clearfix">
            <div className="col-lg-6 col-md-6 col-sm-12 service-block">
              <div className="content_block_one">
              <video
                    className="image-services"
                    loop
                    muted
                    autoPlay
                    playsInline
                    preload="false"
                 // style={{ width: '650px', height: '400px' }}
                  >
                    <source
                      src="/assets/animations/foundermessage.mp4"
                      type="video/mp4"
                    />
                  </video><br/><br/>
              </div>
              </div>
              <div className="col-lg-6 col-md-6 col-sm-6 content-column">
                <div className="content_block_one">
                  <div className="content-box p_relative ml_60">
                    <div className="sec-title mb-2">
                      <span className="sub-title">
                       <h1>Founders Message</h1>
                      </span>
                      
                    </div>
                    <div className="text mb_35">
                      <p>
                      “We have worked as consultants for 1.5 decades doing strategic consulting for tech companies and L&D consulting and eLearning development for multiple industries.
                       In these years, we found that there are certain set of roadblocks that brands face in their growth journey and which is why they needed our consulting and expertise.
                        We founded Blitz Insights on the principle that deep industry knowledge, realistic business functioning expertise, and a repeatable “Discovery to Growth to Scale” playbook yield greater results. 
                      By leveraging our team, process, and unique business model, we help brands build and scale a business while avoiding the same pitfalls that so many companies before them hit.
                      </p><br/>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

<section class="section-services">
		<div class="container">
			<div class="row justify-content-center text-center">
				<div class="col-md-10 col-lg-8">
					<div class="header-section">
						<h2 class="title">Exclusive Services</h2>
						{/* <p class="description">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur malesuada fermentum purus, eu volutpat nisi laoreet id. Phasellus fringilla accumsan metus, at tempor est hendrerit et.</p> */}
					</div>
				</div>
			</div>
			<div class="row">
		
				<div class="col-md-6 col-lg-4">
					<div class="single-service">
						<div class="content">
							<span class="icon">
								<i class="fab fa-battle-net"></i>
							</span>
							<h3 class="title">Resources</h3>
							<ol >
  <li className="about-list"> <p className="about-text">Expertise</p></li>
  <li className="about-list"><p className="about-text">Insightful Blogs</p></li>
  <li className="about-list"><p className="about-text">Methodology</p></li>
  <li className="about-list"><p className="about-text">Our Work</p></li>
  <br/><br/>
</ol>
						</div>
						<span class="circle-before"></span>
					</div>
				</div>
				
				<div class="col-md-6 col-lg-4">
					<div class="single-service">
						<div class="content">
							<span class="icon">
								<i class="fab fa-asymmetrik"></i>
							</span>
							<h3 class="title">Our Services</h3>
              <ol >
  <li className="about-list"> <p className="about-text">Customer Insights</p></li>
  <li className="about-list"> <p className="about-text">Brand Insights</p></li>
  <li className="about-list"><p className="about-text">Competitive insights</p></li>
  <li className="about-list"><p className="about-text">Market insights</p></li>
  <li className="about-list"><p className="about-text">Win/Loss Insights</p></li>
  <li className="about-list"><p className="about-text">Social Media Insights</p></li>
</ol>
						</div>
						<span class="circle-before"></span>
					</div>
				</div>
			
				<div class="col-md-6 col-lg-4">
					<div class="single-service">
						<div class="content">
							<span class="icon">
								<i class="fab fa-artstation"></i>
							</span>
							<h3 class="title">Expertise</h3>
							<ol >
  <li className="about-list"> <p className="about-text">BI Generation Engine</p></li>
   <li className="about-list"><p className="about-text">BI Growth Engine</p></li>
  <li className="about-list"><p className="about-text">Market Expertise</p></li>
  <li className="about-list"><p className="about-text">Market Understanding</p></li>
  <br/><br/>
</ol>
						</div>
						<span class="circle-before"></span>
					</div>
				</div>
		
			</div>
		</div>
	</section>
        {/* about-section end */}
        
        {/* service-style-two */}
        <section class="about p_relative pt-4" id="about"  >
  <div class="container">
   
    <div>
      <h2> <br/><br/><br/>Operating model</h2>
      <p>
      Since the founding of the company, we’ve built out a unique process that gives companies a roadmap to go from “Discovery to Growth to Scale”. 
      Our unique and proprietary “H-shaped BI insights generation engine©” allows us to offer the next step in insight-led decision-making process.
      </p>
    </div>
    <img className="ml_20" src="/assets/Insights/BI insights generation engine.png" alt="Team" 
     style={{ width: '600px', height: '400px' }}
    />
  </div>
  
</section>

<section className="team-section sec-pad pt-4 mb-50 ">
  <div className="auto-container centred">
    <div className="sec-title mb_90 centred">
      <span className="sub-title"><h1>Founders</h1></span>
    </div>
    <div className="row clearfix">
      <div className="col-lg-3 col-md-6 col-sm-6 team-block">
        <div
          className="team-block-one wow fadeInUp animated"
          data-wow-delay="00ms"
          data-wow-duration="1500ms"
        >
          <div className="inner-box">
            <div className="image-box">
              <figure className="image">
                <img
                  src="/assets/Image/about-us/rajeev_sir.jpg"
                  alt="Rajeev Suman"
                />
              </figure>
            </div>
            <div className="lower-content">
              <h4>Rajeev Suman</h4>
              <span className="designation">
                Co-founder and VP of Global Delivery
              </span><br/>
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-3 col-md-6 col-sm-6 team-block">
        <div
          className="team-block-one wow fadeInUp animated"
          data-wow-delay="200ms"
          data-wow-duration="1500ms"
        >
          <div className="inner-box">
            <div className="image-box">
              <figure className="image">
                <img
                  src="/assets/Image/about-us/abhishek_sir.jpg" 
                  alt="Abhishek Kumar"
                />
              </figure>
            </div>
            <div className="lower-content">
              <h4>Abhishek Kumar</h4>
              <span className="designation">
                Co-founder and VP of Sales
              </span>
            </div>
            <br />
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
        <div className="sec-title centred mb_20 p_relative pt-4">
                <span className="sub-title">OUR STORY </span>
                <h2>How we get started</h2>
              </div>
        <div class="process">
    <ol class="process-items">
        <li class="active">Company Started
        <em>15/02/2017</em></li>
        <li>Helped Everyone With Blog & Insightful Resources
        <em>09/08/2018</em></li>
        <li>03
        Onboarded With Some Of Top Clients
        <em>1/12/2018</em></li>
        <li>Win Multiple Award
        <em>09/02/2020</em></li>
    </ol>
    <canvas id="canvas" width="800" height="55"></canvas>
</div>

<section className="clients-section p_relative mb-0 pb-2 pt-3">
          <div className="auto-container">
            <Slider {...sliderSettings}>
              {/* Your slider items go here */}
              {/* Example item: */}

              <div className="inner-box">
                <figure className="clients-log">
                  <img
                    src="/assets/web-logo/logo1.jpg"
                    alt=""
                    className="img-fluid"
                  />
                </figure>
              </div>
              <div className="inner-box">
                <figure className="clients-log">
                  <img
                    src="/assets/web-logo/logo8.jpg"
                    alt=""
                    className="img-fluid"
                  />
                </figure>
              </div>
              <div className="inner-box">
                <figure className="clients-log">
                  <img
                    src="/assets/web-logo/logo3.jpg"
                    alt=""
                    className="img-fluid"
                  />
                </figure>
              </div>
              {/* <div className="inner-box">
                <figure className="clients-log">
                  <img
                    src="/assets/web-logo/logo6.jpg"
                    alt=""
                    className="img-fluid"
                  />
                </figure>
              </div> */}
              <div className="inner-box">
                <figure className="clients-log">
                  <img
                    src="/assets/web-logo/logo4.jpg"
                    alt=""
                    className="img-fluid"
                  />
                </figure>
              </div>
              <div className="inner-box">
                <figure className="clients-log">
                  <img
                    src="/assets/web-logo/logo5.jpg"
                    alt=""
                    className="img-fluid"
                  />
                </figure>
              </div>
              <div className="inner-box">
                <figure className="clients-log">
                  <img
                    src="/assets/web-logo/logo-1.jpg"
                    alt=""
                    className="img-fluid"
                  />
                </figure>
              </div>
              <div className="inner-box">
                <figure className="clients-log">
                  <img
                    src="/assets/web-logo/logo-8.jpg"
                    alt=""
                    className="img-fluid"
                  />
                </figure>
              </div>
              <div className="inner-box">
                <figure className="clients-log">
                  <img
                    src="/assets/web-logo/logo-3.jpg"
                    alt=""
                    className="img-fluid"
                  />
                </figure>
              </div>
              <div className="inner-box">
                <figure className="clients-log">
                  <img
                    src="/assets/web-logo/logo-4.jpg"
                    alt=""
                    className="img-fluid"
                  />
                </figure>
              </div>
            </Slider>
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
