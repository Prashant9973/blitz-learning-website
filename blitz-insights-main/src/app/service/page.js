"use client";
import Layout from "../components/layout/Layout";
import Link from "next/link";
import { useState } from "react";
import "../main.css";
import RootLayout from '../RootLayout';
export default function Services() {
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

  return (
    <>
    <RootLayout
            title="Services | Custom eLearning Services Company - Blitz Learning Technologies"
            description="Transform your team with Blitz Learning service- your go-to custom eLearning solutions company. Elevate skills and efficiency with tailored courses."
        >
            {/* Content of the page */}
        </RootLayout>
      <Layout headerStyle={2} footerStyle={1} breadcrumbTitle="Our Services">
        <div>
          {/* service-style-two */}
          <section className="service-style-two p_relative pt-4">
            <div className="auto-container">
              <div className="sec-title centred mb_50">
                <span className="sub-title">
              <p>  <h2> At Blitz Insights, we deliver exceptional, tailored services
                  with expertise and dedication, empowering businesses of all
                  sizes in today's competitive landscape.</h2> </p>
                </span>
                {/* <h2>Provide the Best Consulting in This Industry</h2> */}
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
                      src="/assets/animations/insight our services.mp4"
                      type="video/mp4"
                    />
                  </video>
                </div>
              </div>
            </div>

            {/* ASAS */}
<br/><br/>
            <div className="auto-container">
              <div className="sec-title centred mb_50">
               <p> <span className="sub-title"><h1>What we do ?</h1></span>
                <h2>Provide the best consulting in this industry</h2></p>
              </div>
              <div className="row clearfix">
                <div className="col-lg-6 col-md-6 col-sm-12 service-block">
                  <div
                    className="service-block-two wow fadeInUp animated"
                    data-wow-delay="0ms"
                    data-wow-duration="1500ms"
                  >
                    <div className="inner-box p_relative pt-4">
                      <figure className="image-box">
                        <img
                          src="/assets/Image/home_page/customer.jpg"
                          alt="/"
                        />
                      </figure>
                      <div className="lower-content">
                        <div className="inner">
                          <div className="icon-box">
                            <img
                              className="icon-02"
                              src="/assets/images/icon/custom e-learning .png"
                            ></img>
                          </div> 
                          <h3>
                            <Link href="/customer">
                              Customer Insights
                            </Link>
                          </h3>
                          <p>
                          We take market research a step further and dive deep into customer discovery in order to develop product-market fit. It helps you build a marketing and sales process tailored to your audience.
                          </p>
                          <div className="btn-box">
                            <Link
                              href="/customer"
                              className="theme-btn-one"
                            >
                              Read More
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-lg-6 col-md-6 col-sm-12 service-block">
                  <div
                    className="service-block-two wow fadeInUp animated"
                    data-wow-delay="0ms"
                    data-wow-duration="1500ms"
                  >
                    <div className="inner-box p_relative pt-4">
                      <figure className="image-box">
                        <img
                          src="/assets/Image/home_page/market.jpg"
                          alt="/"
                        />
                      </figure>
                      <div className="lower-content">
                        <div className="inner">
                          <div className="icon-box">
                            <img
                              className="icon-02"
                              src="/assets/images/icon/custom e-learning .png"
                            ></img>
                          </div>
                          <h3>
                            <Link href="/markert">
                              Market Insights
                            </Link>
                          </h3>
                          <p>
                          Our team dives deep and asks all the tough questions you need to ask to achieve your objectives.
A detailed report assessing market opportunities and risks for informed decision-making. </p>
                         
                          <div className="btn-box">
                            <Link
                              href="/market"
                              className="theme-btn-one"
                            >
                              Read More
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-lg-6 col-md-6 col-sm-12 service-block">
                  <div
                    className="service-block-two wow fadeInUp animated"
                    data-wow-delay="0ms"
                    data-wow-duration="1500ms"
                  >
                    <div className="inner-box p_relative pt-4">
                      <figure className="image-box">
                        <img
                          src="/assets/Image/home_page/brand.jpg"
                          alt="/"
                        />
                      </figure>
                      <div className="lower-content p_relative pt-4">
                        <div className="inner">
                          <div className="icon-box">
                            <img
                              className="icon-02"
                              src="/assets/images/icon/custom e-learning .png"
                            ></img>
                          </div>
                          <h3>
                            <Link href="/brand">
                              Brand Insights
                            </Link>
                          </h3>
                          <p>
                          At the heart of our brand lies a deep understanding of our customers, their needs, and the ever-changing market landscape.
                           We believe in the power of brand insight to guide our decisions, fuel our creativity, and foster meaningful connections.
                          </p>
                          <div className="btn-box">
                            <Link
                              href="/brand"
                              className="theme-btn-one"
                            >
                              Read More
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>


                <div className="col-lg-6 col-md-6 col-sm-12 service-block">
                  <div
                    className="service-block-two wow fadeInUp animated"
                    data-wow-delay="300ms"
                    data-wow-duration="1500ms"
                  >
                    <div className="inner-box p_relative pt-4">
                      <figure className="image-box">
                        <img
                          src="/assets/Image/home_page/competitive.jpg"
                          alt="/"
                        />
                      </figure>
                      <div className="lower-content">
                        <div className="inner">
                          <div className="icon-box">
                            <img
                              className="icon-02"
                              src="/assets/images/icon/content services .png"
                            ></img>
                          </div>
                          <h3>
                            <Link href="/competitive">
                              Competitive Insights
                            </Link>
                          </h3>
                          <p>
                          How do your prices, promotions and assortments compare with your competitors? Easily identify margin opportunities by pinpointing where your competitors are above market, similarly priced, below market, or out of stock.
                           Get visibility by best sellers, price range, brand, category and product for a clear picture of your competitive position and areas to drive strategic action.
                          </p>
                          <div className="btn-box">
                            <Link
                              href="/competitive"
                              className="theme-btn-one"
                            >
                              Read More
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-lg-6 col-md-6 col-sm-12 service-block">
                  <div
                    className="service-block-two wow fadeInUp animated"
                    data-wow-delay="0ms"
                    data-wow-duration="1500ms"
                  >
                    <div className="inner-box p_relative pt-4">
                      <figure className="image-box">
                        <img
                          src="/assets/Image/home_page/winloss.jpg"
                          alt=""
                        />
                      </figure>
                      <div className="lower-content">
                        <div className="inner">
                          <div className="icon-box">
                            <img
                              className="icon-01"
                              src="/assets/images/new-icon/Vdo Production.png"
                            ></img>
                          </div>
                          <h3>
                            <Link href="/winloss">
                              Win/Loss Insights
                            </Link>
                          </h3>
                          <p>
                          Blitz insights offers valuable information and actionable intelligence to help organizations understand the factors that contribute to their successes and failures.
                          </p>
                          <div className="btn-box">
                            <Link
                              href="/winloss"
                              className="theme-btn-one"
                            >
                              Read More
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6 col-sm-12 service-block">
                  <div
                    className="service-block-two wow fadeInUp animated"
                    data-wow-delay="600ms"
                    data-wow-duration="1500ms"
                  >
                    <div className="inner-box p_relative pt-4 ">
                      <figure className="image-box">
                        <img
                          src="/assets/Image/home_page/social-media.jpg"
                          alt="/"
                        />
                      </figure>
                      <div className="lower-content ">
                        <div className="inner">
                          <div className="icon-box">
                            <img
                              className="icon-01"
                              src="/assets/images/New-Images/learning consulting.png"
                            ></img>
                          </div>
                          <h3>
                            <Link href="/socialmeadia">
                              Social Media Insights
                            </Link>
                          </h3>
                          <p>
                          Taking steps to understand your audience using social data can help you in so many ways.
                          For example, analyzing your past posts can help you find your unique best time to share.
                          </p>
                          <div className="btn-box">
                            <Link
                              href="/socialmeadia"
                              className="theme-btn-one"
                            >
                              Read More
                            </Link>
                          </div>
                        </div>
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
