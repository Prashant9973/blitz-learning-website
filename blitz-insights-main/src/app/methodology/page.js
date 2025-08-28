"use client";
import Layout from "../components/layout/Layout";
import TestimonialSlider5 from "../components/slider/TestimonialSlider5";
import TestimonialSlider1 from "../components/slider/TestimonialSlider1";
import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
// import "../main.css";
import "../cards.css";
import "../methodology.css";
import RootLayout from '../RootLayout';

export default function Services() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    selectedOption: "Content Services", // Default value for the select box
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    console.log("Form Data:", formData);

    try {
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

      console.log("Server Response:", response.data);

      alert("Success! Data submitted successfully.");

      setFormData({
        name: "",
        email: "",
        phone: "",
      });
      setIsSubmitting(false);
      router.refresh();

    } catch (error) {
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
        title="Translate and localize your content with effective regional connect"
        description="Blitz Learning Technologies - Tailored content to match your requirements and our localization services help you translate and localize your content with effective regional connect."
      >
        {/* Content of the page */}
      </RootLayout>
      <Layout headerStyle={2} footerStyle={1} breadcrumbTitle="Methodology">
        <div>
          <section className="about1 p_relative pt-4" id="about1">
            <div className="container">
              <div>
                <h2> <br/> <br/><br/> <br/><br/>Methodology</h2>
                <p>
                   Our proven system of successful insight generation engine helps leverage SMEs from multiple disciplines and provide our services in a cost and time-effective way to benefit your brand. Our unique BI growth engine©is a unique “Discovery to Growth to Scale” playbook.It is the backbone of our services, allowing for consistency and scalability across our delivery and a layer of transparency for all stakeholders. For clients, the engine takes the pain out of growing by offering a consistent path to value, giving you the tools and resources, you need — when you need them.
                </p>
              </div>
              <img className="ml_10" src="/assets/Insights/00.png" alt="Team"/>
            </div>
          </section>

          <section class="service-section py-2">
  <div class="container">
    <div class="row justify-content-center py-3">
    <div className="sec-title centred mb_10">
                <span className="sub-title"><h1>What we do ?</h1></span>
               
              </div>
    </div>
    <div class="row">
      <div class="col-md-6 col-lg-6 col-12">
        <div class="icon-box">
          <i class="fa fa-briefcase service-icon"></i>
          <p class="service-title"><a href="#">Value Driven Project Execution</a></p>
          <p class="service-para">Our experienced and skilled team executes the playbook and the
research plan, working together with the client to complete the
research objectives that drive value...</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-6 col-12 mt-4 mt-md-0">
        <div class="icon-box">
          <i class="fa fa-clipboard service-icon"></i>
          <p class="service-title"><a href="#">Intelligence-Based Insights</a></p>
          <p class="service-para">Our proprietary BI insights generation engine©enables
and insights teams scan through all four lenses of decis
assist our clients in informed decision making.
</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-6 col-12 mt-4 mt-md-0">
        <div class="icon-box">
          <i class="fa fa-chart-bar service-icon"></i>
          <p class="service-title"><a href="#">Our proven “BI growth engine©”</a></p>
          <p class="service-para">Honed at multiple fortune brands, our proprietary playbook drives value and transparency through a defined process aligned by growth stage and company discipline.</p>
        </div>
      </div>
    </div>
  </div>
</section>





{/*   --------------------------------------------------------------------------------------------  */}         
          <section className="service-details p_relative pt-4">
            <div className="auto-container">
              <div className="row clearfix mt_90">
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                  <div className="content_block_three">
                    <div className="content-box p_relative">
                      <div className="sec-title mb_30">
                        <img
                          className="services-images"
                          src="/assets/services-footer/conntent-serviecs.jpg"
                          alt="Content Services"
                        />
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
                          className="default-form"
                          id="contact-form"
                          onSubmit={handleSubmit1}
                        >
                          <div className="row clearfix">
                            <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                              <input type="hidden" name="subject" value="Connecting for content services" />
                              <input
                                type="text"
                                name="name"
                                placeholder="Your name"
                                required
                              />
                            </div>
                            <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                              <input
                                type="email"
                                name="email"
                                placeholder="Email address"
                                required
                              />
                            </div>
                            <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                              <input
                                type="text"
                                name="phone"
                                placeholder="Phone number"
                                required
                              />
                            </div>
                            <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                              <div className="select-box">
                                <select
                                  className="selectpicker"
                                  name="selectedOption"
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
                                type="submit"
                                className="theme-btn-one"
                                value="Submit"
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
          </section>
        </div>
      </Layout>
    </>
  );
}
