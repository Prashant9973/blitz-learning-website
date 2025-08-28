"use client";
import Layout from "../components/layout/Layout";
import Link from "next/link";
import { useState } from "react";
// import "../main.css";
import RootLayout from "../RootLayout";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/swiper-bundle.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import "../cards.css";
import Funfacts from "../components/sections/home1/Funfacts";
export default function Sitemap() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isActive, setIsActive] = useState({
    status: false,
    key: 1,
  });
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
  async function handleSubmit1(event) {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "15cf9264-6c64-493d-9d22-5c01c43df043");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    });
    const result = await response.json();
    if (result.success) {
      console.log(result);
      alert("Data is submitted is sucessfully");
      document.getElementById("contact-form").reset();
      router.refresh("/sitemap");
    }
  }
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
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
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
        title="Sitemap | Custom eLearning Services Company - Blitz Learning Technologies"
        description="Transform your team with Blitz Learning service- your go-to custom eLearning solutions company. Elevate skills and efficiency with tailored courses."
      >
        {/* Content of the page */}
      </RootLayout>
      <Layout headerStyle={2} footerStyle={1}>
        <section
          className="service-section p_relative centred bg-color-1 sec-pad"
          style={{ padding: "50px" }}
        >
          <div className="auto-container">
            <div className="sec-title mb_30">
              <span className="sub-title">Why choose us?</span>
              <h2>
                We're the architects of enduring learning experiences through
                innovative strategies, personalized content, and interactive
                engagement
              </h2>
            </div>
          </div>
          <div className="auto-container">
            <Swiper {...swiperOptions1} className="theme_carousel owl-theme">
              <SwiperSlide className="slide ">
                <div class="boxesContainer">
                  <div class="cardBox">
                    <div class="card">
                      <div
                        class="front custom-card-image"
                        style={{
                          backgroundImage:
                            "url(/assets/why-us/business-understanding.jpg)",
                        }}
                      >
                        <img
                          className="icon-02"
                          src="/assets/why-us/crisp-business-understanding.png"
                        ></img>

                        <h3 className="text-white">
                          Crisp business understanding
                        </h3>
                      </div>
                      <div class="back bg-dark ">
                        <p className="text-white">
                          {" "}
                          We understand the criticality of service quality for
                          outsourced business requirements. We provide
                          actionable and result-oriented training courses for
                          your business processes with the highest quality.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div class="cardBox">
                    <div class="card">
                      <div
                        class="front custom-card-image"
                        style={{
                          backgroundImage:
                            "url(/assets/why-us/measurable-cost-advantage.jpg)",
                        }}
                      >
                        <img
                          className="icon-02"
                          src="/assets/why-us/measurable cost advantage (2).png"
                        ></img>
                        <h3 className="text-white">
                          {" "}
                          Measurable cost advantage
                        </h3>
                      </div>
                      <div class="back bg-dark">
                        <p className="text-white">
                          We provide a proven cost advantage of up to 30% over
                          our competitors in India and around 50% over standard
                          rates in the US and Europe.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div class="cardBox">
                    <div class="card">
                      <div
                        class="front custom-card-image"
                        style={{
                          backgroundImage:
                            "url(/assets/why-us/heigh-Quality.jpg)",
                        }}
                      >
                        <img
                          className="icon-02"
                          src="/assets/why-us/heigh reliability.png"
                        ></img>
                        <h3 className="text-white">High quality</h3>
                      </div>
                      <div class="back bg-dark">
                        <p className="text-white">
                          {" "}
                          With a rigor to ensure the highest quality, we employ
                          the best skills in the market with a deep
                          understanding of organizational L&D initiatives and
                          psychology. Our SMEs, developers, and designers are
                          highly skilled with experience of multiple years in
                          the industry.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>

              <SwiperSlide className="slide">
                <div class="boxesContainer">
                  <div class="cardBox">
                    <div class="card">
                      <div
                        class="front custom-card-image"
                        style={{
                          backgroundImage:
                            "url(/assets/why-us/global-delivery.jpg)",
                        }}
                      >
                        <img
                          className="icon-02"
                          src="/assets/why-us/global delivery (1).png"
                        ></img>

                        <h3 className="text-white">Global delivery</h3>
                      </div>
                      <div class="back bg-dark ">
                        <p className="text-white">
                          {" "}
                          We can deliver projects across 4 continents in over 35
                          languages and growing. Our teams work as an extension
                          of our clients.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div class="cardBox">
                    <div class="card">
                      <div
                        class="front custom-card-image"
                        style={{
                          backgroundImage:
                            "url(/assets/why-us/growth-record.jpg)",
                        }}
                      >
                        <img
                          className="icon-02"
                          src="/assets/why-us/Proven growth record2.png"
                        ></img>
                        <h3 className="text-white">Proven growth record</h3>
                      </div>
                      <div class="back bg-dark">
                        <p className="text-white">
                          We have been growing at over 150% in the past 9 years
                          of our incorporation. The growth is attributed to 95%
                          repeat business.We have grown by over 150% in the past
                          nine years of our incorporation. The growth is
                          attributed to 95% repeat business.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div class="cardBox">
                    <div class="card">
                      <div
                        class="front custom-card-image"
                        style={{
                          backgroundImage: "url(/assets/why-us/crediblity.jpg)",
                        }}
                      >
                        <img
                          className="icon-02"
                          src="/assets/why-us/high credibility.png"
                        ></img>
                        <h3 className="text-white">High credibility</h3>
                      </div>
                      <div class="back bg-dark">
                        <p className="text-white">
                          In a very short span of time, we managed to onboard
                          multiple fortune companies with a repeat business of
                          over 95% from our first- and second-year clients.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slide ">
                <div class="boxesContainer">
                  <div class="cardBox">
                    <div class="card">
                      <div
                        class="front custom-card-image"
                        style={{
                          backgroundImage:
                            "url(/assets/why-us/value-addition.jpg)",
                        }}
                      >
                        <img
                          className="icon-02"
                          src="/assets/why-us/value-edtision.png"
                        ></img>

                        <h3 className="text-white">
                          Unparalleled value addition
                        </h3>
                      </div>
                      <div class="back bg-dark ">
                        <p className="text-white">
                          We offer 3 months of extended support for our courses,
                          covering minor updates for up to 3 sprints at no extra
                          cost. Source files and SCORM published files are
                          included in the agreed project price.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div class="cardBox">
                    <div class="card">
                      <div
                        class="front custom-card-image"
                        style={{
                          backgroundImage:
                            "url(/assets/why-us/business-understanding.jpg)",
                        }}
                      >
                        <img
                          className="icon-02"
                          src="/assets/why-us/crisp-business-understanding.png"
                        ></img>

                        <h3 className="text-white">
                          Crisp business understanding
                        </h3>
                      </div>
                      <div class="back bg-dark ">
                        <p className="text-white">
                          {" "}
                          We understand the criticality of service quality for
                          outsourced business requirements. We provide
                          actionable and result-oriented training courses for
                          your business processes with the highest quality.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div class="cardBox">
                    <div class="card">
                      <div
                        class="front custom-card-image"
                        style={{
                          backgroundImage:
                            "url(/assets/why-us/measurable-cost-advantage.jpg)",
                        }}
                      >
                        <img
                          className="icon-02"
                          src="/assets/images/icon/proven growth record.png"
                        ></img>
                        <h3 className="text-white">
                          {" "}
                          Measurable cost advantage
                        </h3>
                      </div>
                      <div class="back bg-dark">
                        <p className="text-white">
                          We provide a proven cost advantage of up to 30% over
                          our competitors in India and around 50% over standard
                          rates in the US and Europe.
                        </p>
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
        <div className="auto-container mt-4">
          <div className="sec-title centred mb_50">
            <section id="sec1">
              <span className="sub-title mb-4">Our Services</span>
              <div className="row sitebox">
                <div class="col-md-3">
                  <ul class="live">
                    <li>
                      <a
                        className="site-a1"
                        href="https://www.blitzlearning.in/custom-elearning"
                      >
                        Custom eLearning
                      </a>
                    </li>
                    {/* <li><a href="#">About</a></li>
              <li><a href="#">Clients</a></li>
             */}
                  </ul>
                </div>
                <div class="col-md-3">
                  <ul class="live">
                    <li>
                      <a href="https://www.blitzlearning.in/content-services/">
                        Content services
                      </a>
                    </li>
                    {/* <li><a href="#">About</a></li>
              <li><a href="#">Clients</a></li>
           */}
                  </ul>
                </div>
                <div class="col-md-3 ">
                  <ul class="live">
                    <li>
                      <a href="https://www.blitzlearning.in/video-production">
                        Market Insights
                      </a>
                    </li>
                    {/* <li><a href="#">About</a></li>
              <li><a href="#">Clients</a></li>
              <li><a href="#">Contact Us</a></li> */}
                  </ul>
                </div>
                <div class="col-md-3">
                  <ul class="live">
                    <li>
                      <a href="https://www.blitzlearning.in/learning-consulting">
                        Learning consulting
                      </a>
                    </li>
                    {/* <li><a href="#">About</a></li>
              <li><a href="#">Clients</a></li>
              <li><a href="#">Contact Us</a></li> */}
                  </ul>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="auto-container mt-4">
          <div className="sec-title centred mb_50">
            <section id="sec1">
              <span className="sub-title mb-4">Our Presence</span>
              <div className="row sitebox">
                <div class="col-md-3">
                  <ul class="live">
                    <li>
                      <a className="site-a1" href="#">
                        India
                      </a>
                    </li>
                    <li>
                      <a href="#">Australia</a>
                    </li>
                    <li>
                      <a href="#">Texas</a>
                    </li>
                    <li>
                      <a href="#">Spain</a>
                    </li>
                  </ul>
                </div>
                <div class="col-md-3">
                  <ul class="live">
                    <li>
                      <a href="#">Dubai</a>
                    </li>
                    <li>
                      <a href="#">North America</a>
                    </li>

                    <li>
                      <a href="#">California</a>
                    </li>
                    <li>
                      <a href="#">Netherlands and France</a>
                    </li>
                  </ul>
                </div>
                <div class="col-md-3 ">
                  <ul class="live">
                    <li>
                      <a href="#">USA</a>
                    </li>
                    <li>
                      <a href="#">Brazil</a>
                    </li>
                    <li>
                      <a href="#">Germany</a>
                    </li>
                    {/* <li><a href="#">Contact Us</a></li> */}
                  </ul>
                </div>
                <div class="col-md-3">
                  <ul class="live">
                    <li>
                      <a href="#">London</a>
                    </li>
                    <li>
                      <a href="#">New York</a>
                    </li>
                    <li>
                      <a href="#">Luxemberg</a>
                    </li>
                    {/* <li><a href="#">Contact Us</a></li> */}
                  </ul>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="auto-container mt-4">
          <div className="sec-title centred mb_50">
            <section id="sec1">
              <span className="sub-title mb-4">Our Industries</span>
              <div className="row sitebox">
                <div class="col-md-3">
                  <ul class="live">
                    <li>
                      <a className="site-a1" href="#">
                      Oil & Gas
                      </a>
                    </li>
                    <li>
                      <a href="#">Airline & Aviation</a>
                    </li>
                    <li>
                      <a href="#">Aerospace</a>
                    </li>
                    
                  </ul>
                </div>
                <div class="col-md-3">
                  <ul class="live">
                    <li>
                      <a href="#">Manufacturing</a>
                    </li>
                    <li>
                      <a href="#">Construction</a>
                    </li>

                    <li>
                      <a href="#">Auto Mobile</a>
                    </li>
                  
                  </ul>
                </div>
                <div class="col-md-3 ">
                  <ul class="live">
                    <li>
                      <a href="#">Banking</a>
                    </li>
                    <li>
                      <a href="#">Civil engineering</a>
                    </li>
                   
                    {/* <li><a href="#">Contact Us</a></li> */}
                  </ul>
                </div>
                <div class="col-md-3">
                  <ul class="live">
                    <li>
                      <a href="#">Retail</a>
                    </li>
                    <li>
                      <a href="#">Transportation and logistics</a>
                    </li>
                   
                    {/* <li><a href="#">Contact Us</a></li> */}
                  </ul>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="auto-container mt-4">
          <div className="sec-title centred mb_50">
            <section id="sec1">
              <span className="sub-title mb-4">Our languages</span>
              <div className="row sitebox">
                <div class="col-md-3">
                  <ul class="live">
                    <li>
                      <a className="site-a1" href="#">
                      Arabic
                      </a>
                    </li>
                    <li>
                      <a href="#">Hindi</a>
                    </li>
                    <li>
                      <a href="#">Chinese</a>
                    </li>
                    <li>
                      <a href="#">Czech</a>
                    </li>
                    <li>
                      <a href="#">Turkish</a>
                    </li>
                  </ul>
                </div>
                <div class="col-md-3">
                  <ul class="live">
                    <li>
                      <a href="#">Dutch</a>
                    </li>
                    <li>
                      <a href="#">French</a>
                    </li>

                    <li>
                      <a href="#">German</a>
                    </li>
                    <li>
                      <a href="#">Italian</a>
                    </li>
                  </ul>
                </div>
                <div class="col-md-3 ">
                  <ul class="live">
                    <li>
                      <a href="#">Japanese</a>
                    </li>
                    <li>
                      <a href="#">Portuguese</a>
                    </li>
                    <li>
                      <a href="#">Romanian</a>
                    </li>
                    <li><a href="#">Russian</a></li>
                  </ul>
                </div>
                <div class="col-md-3">
                  <ul class="live">
                    <li>
                      <a href="#">Spanish</a>
                    </li>
                    <li>
                      <a href="#">US English</a>
                    </li>
                    <li>
                      <a href="#"> UK English</a>
                    </li>
                    <li><a href="#">Canadian French</a></li>
                  </ul>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="mb-4">
          <Funfacts />
        </div>


        <section className="contact-style-two sec-pad mt-3">
          <div className="auto-container">
            <div className="row clearfix">
              <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                <div className="content-box mr_70">
                  <div className="sec-title mb_35">
                    {/* <span className="sub-title">Message</span>
                      <h2>Feel free to contact with us</h2>
                      <p className="mt_20 sitemap-paragraph">
                        Feel free to visit our development office or just pick
                        up the phone to chat with a client engagement team
                        representative.
                      </p> */}
                    <img
                      className="services-images"
                      src="/assets/sitemap.jpg"
                    ></img>
                  </div>

                  {/* <ul className="social-links clearfix">
                      <li>
                        <a href="https://www.facebook.com/blitzlearning.in/" target="_blank">
                          <i className="fab fa-facebook-f"></i>
                        </a>
                      </li>
                      <li>
                        <a href="https://twitter.com/i/flow/login?redirect_after_login=%2FBlitzLearrning%2F" target="_blank">
                          <i className="fa-brands fa-x-twitter"></i>
                        </a>
                      </li>
                      <li>
                        <a href="https://www.linkedin.com/uas/login?session_redirect=%2Fcompany%2F13189833%2F" target="_blank">
                          <i className="fab fa-linkedin"></i>
                        </a>
                      </li>
                      <li>
                        <a href="https://www.youtube.com/channel/UCCS6m2rYmcz1zysoDIPYcqA" target="_blank">
                          <i className="fab fa-youtube"></i>
                        </a>
                      </li>
                    </ul> */}
                </div>
              </div>
              <div className="col-lg-6 col-md-12 col-sm-12 form-column mr-4">
                <h3 className="get-in-touch">Get in Touch</h3>
                <br />
                <div className="form-inner">
                  <form
                    id="contact-form"
                    className="default-form"
                    onSubmit={handleSubmit1}
                  >
                    {/* <form   action="https://api.web3forms.com/submit" method="POST" */}
                    <div className="row clearfix">
                      {/* <input type="hidden" name="access_key" value="15cf9264-6c64-493d-9d22-5c01c43df043"/> */}
                      <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                        <input
                          type="text"
                          name="username"
                          // value={formData.username}
                          placeholder="Your name"
                          required
                          // pattern="[A-Za-z]+"
                          // onChange={handleChange}
                        />
                      </div>
                      <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                        <input
                          type="email"
                          name="email"
                          // value={formData.email}
                          placeholder="Your email"
                          required
                          // onChange={handleChange}
                        />
                      </div>
                      <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                        <input
                          type="number"
                          name="phone"
                          // value={formData.phone}
                          required
                          placeholder="Phone"
                          // onChange={handleChange}
                        />
                      </div>
                      <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                        <input
                          type="text"
                          name="subject"
                          // value={formData.subject}
                          required
                          placeholder="Subject"
                          // onChange={handleChange}
                        />
                      </div>

                      <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                        <textarea
                          name="message"
                          placeholder="Type message"
                          // value={formData.message}
                          required
                          // onChange={handleChange}
                        ></textarea>
                      </div>
                      <div className="col-lg-12 col-md-12 col-sm-12 form-group message-btn">
                        <button
                          className="theme-btn theme-btn-one"
                          type="submit"
                          name="submit-form"
                          // disabled={isSubmitting}
                        >
                          Send Message
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
}
