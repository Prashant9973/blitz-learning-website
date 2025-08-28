"use client";
import Layout from "../components/layout/Layout";
import Link from "next/link";
import React, { useState } from "react";
import axios from "axios";
import '../main.css'
import '../cards.css'
import RootLayout from '../RootLayout';
import { useRouter } from "next/navigation";
export default function Services() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    selectedOption: "Market Insights", // Default value for the select box
  });
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Step 5: Handle the form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    console.log("Form Data:", formData);

    try {
      // Make the Axios POST request
      const response = await axios.post(
        "https://biltz-backend.vercel.app/consultationQuery",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: false,
        }
      );

      // Handle the response
      console.log("Server Response:", response.data);

      // Show success alert
      alert("Success! Data submitted successfully.");

      // Reset form data
      setFormData({
        name: "",
        email: "",
        phone: "",
      });
      setIsSubmitting(false);

      // Optional: You can use router.reload() to refresh the page
      router.refresh();

      // Optionally, you can reset the success alert after a certain delay
    } catch (error) {
      // Handle errors
      console.error("Error posting data:", error);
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
          Accept: "application/json"
        },
        body: json
    });
    const result = await response.json();
    if (result.success) {
        console.log(result);
        alert("Data is submitted is sucessfully")
        document.getElementById("contact-form").reset();
       
    }
}
  return (
    <>
    <RootLayout
            title="Help mass distribute your key messages via our video services"
            description="We produce corporate videos and add campaigns for you to enables mass distribution of your key messages via video sharing sites such as YouTube."
        >
            {/* Content of the page */}
        </RootLayout>
      <Layout
        headerStyle={2}
        footerStyle={1}
        breadcrumbTitle="Market Insights"
      >
        <div>
          <section className="service-details p_relative pt-4">
            <div className="auto-container">
              <div className="row clearfix">
                <div className="col-lg-4 col-md-12 col-sm-12 sidebar-side">
                  <div className="service-sidebar mr_40">
                    <div className="sidebar-widget category-widget">
                      <h3>All Services</h3>
                      <ul className="category-list clearfix">
                        <li>
                          <Link
                            href="/video-production"
                            className="current"
                          >
                            Market Insights
                          </Link>
                        </li>
                        <li>
                          <Link href="/content-services">
                            Content Services
                          </Link>
                        </li>
                        <li>
                          <Link href="/learning-consulting">
                            Learning Consulting
                          </Link>
                        </li>
                        <li>
                          <Link href="/custom-elearning">
                            Custom eLearning
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div className="sidebar-widget contact-widget centred">
                      <div className="widget-content">
                        <div
                          className="bg-layer"
                          style={{
                            backgroundImage:
                              "url(/assets/images/service/service-7.jpg)",
                          }}
                        >
                          <img
                            src="/assets/images/our-works/Scenario-Integrity.jpg"
                            alt=""
                          />
                        </div>
                        <h3>
                          Do you need <br />
                          any <span>help?</span>
                        </h3>
                        <div className="icon-box">
                          <i className="icon-29"></i>
                        </div>
                        <div className="inner-box">
                          <p>
                            <a href="mailto:contactus@blitzlearning.in">
                            contactus@blitzlearning.in
                            </a>
                          </p>
                          <h3>
                            <Link href="tel:911204316127">+91-1204316127</Link>
                          </h3>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-8 col-md-12 col-sm-12 content-side">
                  <div className="service-details-content">
                    <div className="content-one mb_40">
                     
                      <div className="text">
                        <h2>
                        Market assessment
                        </h2>
                        <p>
                        Our team dives deep and asks all the tough questions you need to ask to achieve your objectives.
                         The data-driven deliverable is a detailed assessment report that will include a thorough understanding and evaluation of opportunities and risks in the market of your interest.
                        </p>
                        <h3>
                        Opportunity evaluation
                        </h3>
                        <p>
                        Our data-driven process is meant to reduce risks for companies seeking new opportunities. We help identify and understand opportunities in new or existing markets.
                         Our exceptional, process-driven research and analysis eliminates risks, ensuring you have the optimal strategy, positioning, and product-market fit.
                        </p>
                      </div>
                    </div>
                    <div class="container">
                      <div class="row">
                        <div class="col-sm-6">
                          <div class="card card-flip custom-card-height">
                            <div class="card-front custom-card-image" style={{ backgroundImage: 'url(/assets/services/sales-and-promotional-video.jpg)' }}>
                              <div class="card-body">
                              <img
                                className="icon-05"
                                src="/assets/images/new-icon/sales and promotional videos.png"
                              ></img>
                                <h3 class="card-title text-white text-center">SWOT/PEST</h3>
                               
                              </div>
                            </div>
                            <div class="card-back">
                              <div class="card-body">
                                <p >
                                we leverage strategic analysis to provide deep market insights in Our SWOT analysis identifies
                                 internal strengths and weaknesses alongside external opportunities and threats,
                                 while PEST analysis evaluates political, economic, social, and technological factors impacting your business.
                                </p>
                               
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="col-sm-6">
                          <div class="card card-flip custom-card-height">
                            <div class="card-front custom-card-image" style={{ backgroundImage: 'url(/assets/services/training-videos.jpg)' }}>
                              <div class="card-body">
                              <img
                                className="icon-05"
                                src="/assets/images/new-icon/training video.png"
                              ></img>
                                <h3 class="card-title text-white text-center">Competitor Mapping</h3>
                               
                              </div>
                            </div>
                            <div class="card-back">
                              <div class="card-body">
                                <p >
                                our Competitor Mapping service identifies key competitors and analyzes their market positioning, strengths, and weaknesses. 
                                We examine competitors' market share and strategies for maintaining or increasing their presence.
                                 By comparing the features, benefits, and pricing of competitors' products and services, we identify gaps and opportunities for differentiation.
                                </p>
                          
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="col-sm-6">
                          <div class="card card-flip custom-card-height">
                            <div class="card-front custom-card-image" style={{ backgroundImage: 'url(/assets/services/online-videos.jpg)' }}>
                              <div class="card-body">
                              <img
                                className="icon-05"
                                src="/assets/images/new-icon/online-video .png"
                              ></img>
                                <h3 class="card-title text-white text-center">Porter’s Five Forces</h3>
                              </div>
                            </div>
                            <div class="card-back">
                              <div class="card-body text-primary">
                                <p >
                                we leverage Porter’s Five Forces analysis to provide a comprehensive understanding of market dynamics. 
                                This includes evaluating the intensity of competitive rivalry, 
                                the potential threat of new entrants, and the bargaining power of both suppliers and buyers.
                                 We also assess the risk posed by substitute products or services.
                                </p>
                               
                              </div>
                            </div>
                          </div>
                        </div>
                       
                        
                        
                      </div>
                      <div className="text mt_10">
                        <p>
                        Our exceptional, process-driven research and analysis eliminates risks, ensuring you have the optimal strategy, positioning, and product-market fit.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* <section className="expertise-section p_relative bg-color-1"> */}
              <div className="pattern-layer">
                <div
                  className="pattern-1"
                  style={{
                    backgroundImage: "url(assets/images/shape/shape-2.png)",
                  }}
                ></div>
                <div
                  className="pattern-2"
                  style={{
                    backgroundImage: "url(assets/images/shape/shape-3.png)",
                  }}
                ></div>
              </div>
              <div className="auto-container">
                <div className="row clearfix mt_90">
                  <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div className="content_block_three">
                      <div className="content-box p_relative">
                        <div className="sec-title mb_30">
                        <img
                                className="services-images"
                                src="/assets/services-footer/vdo-producation.jpg"
                              ></img>
                        </div>
                       
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div className="content_block_four">
                      <div className="content-box p_relative  centred">
                        <h3>
                          Request for our free <br />
                          consultation
                        </h3>
                        <div className="form-inner">
                          <form
                          //  action="index.php" 
                          //  method="post"
                          id="contact-form"
                           className="default-form"
                            onSubmit={handleSubmit1}
                          >
                            <div className="row clearfix">
                              <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                              <input type="hidden" name="subject" value="Connecting for Market Insights" />
                                <input
                                  type="text"
                                  name="name"
                                  placeholder="Your name"
                                  // value={formData.name}
                                  // onChange={handleInputChange}
                                  required
                                />
                              </div>
                              <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                <input
                                  type="email"
                                  name="email"
                                  placeholder="Email address"
                                  // value={formData.email}
                                  // onChange={handleInputChange}
                                  required
                                />
                              </div>
                              <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                <input
                                  type="text"
                                  name="phone"
                                  placeholder="Phone number"
                                  // value={formData.phone}
                                  // onChange={handleInputChange}
                                  required
                                />
                              </div>
                              <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                <div className="select-box">
                                  <select
                                    className="selectpicker"
                                    name="selectedOption"
                                    // value={formData.selectedOption}
                                    // onChange={handleInputChange}
                                  >
                                    <option value="Market Insights">
                                      Market Insights
                                    </option>
                                    <option value="Learning Consulting">
                                      Learning Consulting
                                    </option>
                                    <option value="Content Services">
                                      Content Services
                                    </option>
                                    <option value="Custom eLearning">
                                      {" "}
                                      Custom eLearning
                                    </option>
                                  </select>
                                </div>
                              </div>
                              <div className="col-lg-12 col-md-12 col-sm-12 form-group message-btn">
                                <button
                                  type="submit" className="theme-btn-one" value="Submit"
                                >
                                  Send Request
                                </button>
                              </div>
                            </div>
                          </form>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* </section> */}
            </div>

            {/* <section className="clients-section p_relative bg-color-2 mt-0">
                    <div className="auto-container">
                      <div className="inner-box">
                        <figure className="clients-logo">
                          <Link href="/about-us">
                            <img
                              src="/assets/images/clients/client_3.jpg"
                              alt=""
                            />
                          </Link>
                        </figure>
                        <figure className="clients-logo">
                          <Link href="/about-us">
                            <img
                              src="/assets/images/clients/client-2.png"
                              alt=""
                            />
                          </Link>
                        </figure>
                        <figure className="clients-logo">
                          <Link href="/about-us">
                            <img
                              src="/assets/images/clients/client-4.jpg"
                              alt=""
                            />
                          </Link>
                        </figure>
                        <figure className="clients-logo">
                          <Link href="/about-us">
                            <img
                              src="/assets/images/clients/client-1.jpg"
                              alt=""
                            />
                          </Link>
                        </figure>
                        <figure className="clients-logo">
                          <Link href="/about-us">
                            <img
                              src="/assets/images/clients/client-3.jpg"
                              alt=""
                            />
                          </Link>
                        </figure>
                      </div>
                    </div>
                  </section> */}
          </section>

          {/* working-process-section end */}
        </div>
      </Layout>
    </>
  );
}
