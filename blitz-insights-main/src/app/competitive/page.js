"use client";
import { useRouter } from "next/navigation";
import Layout from "../components/layout/Layout";
import Link from "next/link";
import axios from "axios";
import "../main.css";
import '../cards.css'
import RootLayout from '../RootLayout';
// import { useState } from 'react'
import React, { useState } from "react";

export default function Services() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    selectedOption: "Custom eLearning", // Default value for the select box
  });
  const [successAlert, setSuccessAlert] = useState(false);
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
        "http://localhost:2410/consultationQuery",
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

  const handleReload = () => {
    router.reload("/");
  };
  async function handleSubmit1(event) {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "15cf9264-6c64-493d-9d22-5c01c43df043");

    // formData.append("access_key", "608eed31-27ef-4c3a-909a-9aaf76a7596f");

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
            title="Engaging, innovative, and cost-effective digital learning solutions"
            description="Unlock excellence with our engaging, innovative, and cost-effective custom learning modules."
        >
            {/* Content of the page */}
        </RootLayout>
      <Layout
        headerStyle={2}
        footerStyle={1}
        breadcrumbTitle="Competitive Insights"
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
                            href="/customer"
                            
                          >
                            Customer Insights
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/market"
                            
                          >
                            Market Insights
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/brand"
                            
                          >
                            Brand Insights
                          </Link>
                        </li>
                        <li>
                          <Link href="/competitive"
                          className="current"
                          >
                            Competitive Insights
                          </Link>
                        </li>
                        <li>
                          <Link href="/winloss">
                            Win/Loss Insights
                          </Link>
                        </li>
                        <li>
                          <Link href="/socialmeadia">
                            Social Media Insights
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
                          Do you need 
                          any help?
                        </h3>
                        <div className="icon-box">
                          <i className="icon-29"></i>
                        </div>
                        <div className="inner-box">
                          <p>
                          <a href="mailto:Info@blitz-insights.com">
                            Info@blitz-insights.com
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
                          Overview
                        </h2>
                        <p>
                        How do your prices, promotions and assortments compare with your competitors? Easily identify margin opportunities by pinpointing where your competitors are above market, similarly priced, below market, or out of stock.
                         Get visibility by best sellers, price range, brand, category and product for a clear picture of your competitive position and areas to drive strategic action.
                        </p>
                      </div>
                    </div>
                    <div className="container">
                      <div className="row">
                        <div className="col-sm-6">
                          <div className="card card-flip custom-card-height">
                            <div className="card-front custom-card-image" style={{ backgroundImage: 'url(/assets/services/marketposition.jpg)' }}>
                              <div className="card-body">
                              <img className="icon-05" src="/assets/images/new-icon/gamification.png"></img>
                                <h3 className="card-title text-white text-center">Market Positioning</h3>
                               
                              </div>
                            </div>
                            <div className="card-back">
                              <div className="card-body">
                                <p>
                               we help you understand your unique value propositions and opportunities for differentiation. 
                                This analysis enables you to effectively target your market, align your brand strategy, and gain a competitive edge, ensuring your business is well-positioned to attract and retain customers.
                                </p>
                               
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-sm-6">
                          <div className="card card-flip custom-card-height">
                            <div className="card-front custom-card-image"  style={{ backgroundImage: 'url(/assets/services/microlearning.jpg)' }}>
                              <div className="card-body">
                              <img className="icon-05" src="/assets/images/new-icon/Micro learning logo (1).png"></img>
                                <h3 className="card-title text-white text-center">SWOT Analysis of Competitors</h3>
                               
                              </div>
                            </div>
                            <div className="card-back ">
                              <div className="card-body">
                                <p>
                                This analysis identifies the strengths, weaknesses, opportunities, and threats of your competitors, providing a clear understanding of their capabilities and vulnerabilities.
                                 By evaluating competitors' strengths, you can identify best practices and potential challenges.
                                </p>
                          
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-sm-6">
                          <div className="card card-flip custom-card-height">
                            <div className="card-front custom-card-image"  style={{ backgroundImage: 'url(/assets/services/technology.jpg)' }}>
                              <div className="card-body">
                              <img className="icon-05" src="/assets/images/new-icon/mobile learning.png"></img>
                                <h3 className="card-title text-white text-center">Technological Advancements</h3>
                              </div>
                            </div>
                            <div className="card-back">
                              <div className="card-body text-primary">
                                <p>
                                This insight helps you understand the technological trends shaping the industry, identify potential areas for investment, and develop strategies to stay ahead.
                                 Keeping abreast of competitors' technological advancements ensures that your business remains competitive and continues to innovate effectively.
                                </p>
                               
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-sm-6">
                          <div className="card card-flip custom-card-height">
                            <div className="card-front custom-card-image"  style={{ backgroundImage: 'url(/assets/services/VR-AR.jpg)' }}>
                              <div className="card-body">
                              <img className="icon-05" src="/assets/images/new-icon/AR,VR vdo training.png"></img>
                                <h3 className="card-title text-white text-center">Customer Acquisition</h3>
                                
                              </div>
                            </div>
                            <div className="card-back">
                              <div className="card-body">
                                <p>
                                Our Customer Acquisition services are designed to leverage competitive insights for strategic growth.
                             By understanding the strengths and strategies of competitors, we craft data-driven acquisition plans that position your business advantageously in the market.
                               </p>
                            
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        
                      </div>
                      <div className="text mt_10">
                        <p>
                          <h2>Competition, Partnership, &M &A analysis</h2>
                          we offer specialized services in Competition, Partnership, and Mergers & Acquisitions (M&A) analysis to help businesses navigate complex market dynamics and make strategic decisions. Our competition analysis evaluates the market positioning of key competitors, identifying their strengths, weaknesses, opportunities, and threats (SWOT) to understand competitive advantages and disadvantages. We map out the competitive landscape to recognize market leaders, challengers, and niche players, analyzing their market share, growth strategies, and key differentiators. Through performance benchmarking, we compare key performance indicators (KPIs) against competitors and use these insights to set realistic targets and improve business performance.
<br />
 Our partnership analysis focuses on identifying potential partners that align with your business goals and values, evaluating their market presence, capabilities, and reputation. We assess potential synergies to ensure mutually beneficial partnerships, analyze how combining resources and expertise can enhance business performance and market reach, and conduct a thorough analysis of potential risks and benefits associated with partnerships. This ensures alignment of strategic objectives and mitigates potential conflicts.
<br />
For Mergers & Acquisitions (M&A) analysis, we identify and evaluate potential M&A targets that align with your strategic objectives, conducting due diligence to assess financial health, market position, and operational capabilities. This comprehensive approach helps businesses make informed decisions and develop strategic alliances that drive innovation and market expansion. </p>                      </div>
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
                      <div className="content-box p_relative ">
                        <div className="sec-title mb_30">
                        <img
                                className="services-images"
                                src="/assets/services-footer/custom.jpg"
                              ></img>
                        </div>
                        
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div className="content_block_four">
                      <div className="content-box p_relative centred">
                        <h3>
                          Request for our free <br />
                          consultation
                        </h3>
                        <div className="form-inner">
                          <form
                          id="contact-form"
                            // action="index.php" 
                            // method="post"
                            className="default-form"
                            onSubmit={handleSubmit1}
                          >
                            <div className="row clearfix">
                              <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                              <input type="hidden" name="subject" value="Connecting for custom eLearning" />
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
                                   <option value="Customer Insights">
                                      Customer Insights
                                    </option>
                                    <option value="Market Insights">
                                      Market Insights
                                    </option>
                                    <option value="Brand Insights">
                                      Brand Insights
                                    </option>
                                    <option value="Competitive Insights">
                                      Competitive Insights
                                    </option>
                                    <option value="Win/Loss Insights">
                                      Win/Loss Insights
                                       </option>
                                       <option value="Social Media Insights">
                                      Social Media Insights
                                       </option>
                                  </select>
                                </div>
                              </div>
                              <div className="col-lg-12 col-md-12 col-sm-12 form-group message-btn">
                                <button
                                  // type="submit"
                                  // className="theme-btn-one"
                                  // disabled={isSubmitting}
                                  type="submit" className="theme-btn-one" value="Submit"
                                >
                                  Send request
                                </button>

                                {/* <button onClick={handleReload}>Reload</button> */}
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

           
          </section>

          {/* working-process-section end */}
        </div>
      </Layout>
    </>
  );
}
