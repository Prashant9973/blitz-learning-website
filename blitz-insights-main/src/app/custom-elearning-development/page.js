"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Layout from "../components/layout/Layout";
import RootLayout from "../RootLayout";
import Features from "../components/sections/home1/Features";
import Services from "../components/sections/home1/Services";
import Funfacts from "../components/sections/home1/Funfacts";
import WhyChooseUs from "../components/sections/home1/WhyChooseUs";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import Modal from "react-modal";
import PopupStyles from "../landing.css"; // Importing CSS module
import "../config.js";
import "../contact.css";
import "../landing.css";

export default function Contact() {
  const [isMobile, setIsMobile] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsMobile(window.innerWidth <= 767);
    }
  }, []);

  const togglePopup = () => {
    setShowPopup(!showPopup);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    formData.append("access_key", "269beb43-f721-44ff-bc00-116870a97860");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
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
        alert("Data Successfully Submitted");
        document.getElementById("modal-contact-form").reset();
      } else {
        console.error("Form submission failed:", result.message);
      }
    } catch (error) {
      console.error("Error posting data:", error);
    }
  };

  return (
    <>
      <RootLayout
        title="Custom eLearning Services Company - Blitz Learning Technologies"
        description="Transform your team with Blitz Learning service- your go-to custom eLearning solutions company. Elevate skills and efficiency with tailored courses."
      >
        {/* Content of the page */}
      </RootLayout>
      <Layout headerStyle={2} footerStyle={1}>
        <div className="desktop">
          <main className="main-cont">
            <div className="frame-a">
              <a href="#" className="logo">
                <div className="frame-b">
                  <h1 className="waveform">
                    Blitz <span className="learnin">Learning</span> Technologies
                  </h1>
                  <div className="rectangle"></div>
                </div>
              </a>
            </div>
            {/* {showPopup && (
        <div className={PopupStyles.popup}>
          <div className={PopupStyles.popupContent}>
            <h2>Expert Chat</h2>
            <p>This is the content of the pop-up.</p>
            <button onClick={togglePopup}>Close</button>
          </div>
        </div>
      )} */}
            <section className="sign-up-callout">
              <div className="start-trial-frame">
                <div className="resource-frame">
                  <div className="social-media-buttons-frame">
                    <div className="header-text">
                      {/* <button id="trusted-clients-button">
                        <i id="icon" className="fas fa-check-circle"></i>
                        Trusted by Leading 300+ Clients
                      </button> */}
                      <h1 className="the-1-source-container">
                      Transform your customer eLearning experience with Blitz Learning Technologies.
                      </h1>
                      {/* <p className="para">
                        Revolutionize your customer learning experiences with
                        Blitz Learning Technologies
                      </p> */}
                      <h2 className="an-ever-growing-resource">     
Our expertise in modernizing existing software and creating innovative new solutions allows us to harness cutting-edge technologies. We deliver high-quality, future-proof, and interactive eLearning platforms designed to achieve optimal learning outcomes and maximize user satisfaction.
                      </h2>
                      <h2 className="an-ever-growing-resource">
                      Blitz Learning Technologies distinguishes itself as the premier global eLearning solutions provider by providing guidance, counsel, and design to meet challenging issues and integrate learning tactics with corporate objectives.
                      </h2>
                    </div>
                    <button id="b1">
                      <Link href="/contact" id="b1">
                        Speak With An Expert
                      </Link>
                    </button>
                  </div>
                  <div className="form-frame">
                    <form
                      id="contact-form"
                      onSubmit={handleSubmit}
                      className="sign-up-form"
                    >
                      <input
                        type="text"
                        name="name"
                        className="input-text"
                        placeholder="Full Name"
                        required
                        onChange={handleChange}
                      />
                      <input
                        type="email"
                        name="email"
                        className="input-text"
                        placeholder="Your Email"
                        required
                        onChange={handleChange}
                      />
                      <PhoneInput
                        country={"in"}
                        value={formData.phone}
                        onChange={(phone) =>
                          setFormData((prevData) => ({
                            ...prevData,
                            phone: phone,
                          }))
                        }
                        inputStyle={
                          isMobile
                            ? { width: "285px", height: "45px" }
                            : { width: "100%", height: "45px" }
                        }
                        className="phone-input"
                        inputProps={{
                          name: "phone",
                          required: true,
                          autoFocus: false,
                        }}
                      />
                      <input
                        type="text"
                        name="subject"
                        className="input-text"
                        placeholder="Subject"
                        required
                        onChange={handleChange}
                      />
                      <input
                        name="message"
                        type="text"
                        className="input-text"
                        placeholder="Type Message"
                        required
                        onChange={handleChange}
                      />
                      <div className="submit-button">
                        <button type="submit" value="Submit">
                          <div className="create-account">Submit</div>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </section>
          </main>
        {/* </div>
        <div class="wrap">
          <div class="row1 odd-row">
            <div class="img-wrap">
              <img
                src="/assets/our-team/landing.jpg"
                alt=""
                width="500"
                height="230"
              />
            </div>
            <div class="text-block">
              <h3>
                <span className="blue-text">Plug-and-Play</span> eLearning
                Solutions
              </h3>
              <p>
                Discover the power of Plug-and-Play eLearning Solutions,
                designed to revolutionize the way education is accessed and
                delivered. These ready-to-use platforms not only eliminate the
                complexities of setup but also offer a budget-friendly approach
                to accessing seamless learning experiences. With an intuitive
                interface and pre-configured functionalities, these solutions
                prioritize simplicity, empowering educators to focus on content
                creation while ensuring learners effortlessly engage with a
                wealth of resources and interactive tools.
              </p>

              <button id="c1">
                <Link href="/contact" id="c1">
                  Let's Get Started
                </Link>
              </button>
            </div>
          </div>
          <div class="row1 even-row">
    
    <div class="text-block">
      <h3><span className="blue-text">Custom eLearning</span> Software Development Company</h3>
      <p>When it comes to advancing your educational initiatives, custom eLearning software development services offer an unparalleled edge. Tailored to your specific needs, these solutions provide a unique opportunity to craft a learning platform that aligns precisely with your educational objectives and audience requirements. Unlike off-the-shelf options, custom development grants you the flexibility to personalize every aspect of the software, from design to functionality, ensuring an engaging and seamless user experience.</p>
      
      <button id="c1" >
                     <Link href="/contact" id="c1">
                     Let's Get Started
           </Link>
                   </button>
    </div>
    <div class="img-wrap">
      <img src="/assets/our-team/landing.jpg" alt="" width="500" height="230" />
    </div>
   

  </div> */}
        </div>
        <Features />
        <Services />
        <WhyChooseUs />
        <br />
        <br />
        <Funfacts />
        <br />
        <br />
        <br />
        <br />
      </Layout>
    </>
  );
}
