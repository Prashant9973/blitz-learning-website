import Link from "next/link";
import "../../../main.css";

export default function Features() {
  return (
    <>

      <section className="feature-section  pd-5 mt-5 mb-5 centred">

      <div className="auto-container">
            <div className="sec-title centred mb_50">
              <span className="sub-title"><h1>We help brands make smarter Decisions by actionable insights</h1></span>
            </div>
            <div className="row clearfix">
              <div className="col-lg-4 col-md-6 col-sm-12 service-block">
                <div
                  className="service-block-two wow fadeInUp animated"
                  data-wow-delay="00ms"
                  data-wow-duration="1500ms"
                >
                  <div className="inner-box  p_relative pt-4">
                    <figure className="image-box">
                      <img
                       src="/assets/Image/home_page/Training-Whitespaces-Unearthed.jpg" alt=""
                      />
                    </figure>
                    <div className="lower-content">
                      <div className="inner">
                        <div className="icon-box">
                          <img
                            className="icon-04"
                            src="/assets/images/New-Images/icon-1.png"
                          ></img>
                        </div>
                        <h3 style={{ textAlign: "left" }}>
                        
                        Analysis competitors
                        
                        </h3>
                        <p style={{ textAlign: "left" }}>
                        Our development team at Blitz Insights conducts thorough research on your key competitors, analyzing their online presence and strategies to help you gain a competitive edge in the market.
                        </p>
                       
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12 service-block">
                <div
                  className="service-block-two wow fadeInUp animated"
                  data-wow-delay="300ms"
                  data-wow-duration="1500ms"
                >
                  <div className="inner-box  p_relative pt-4">
                    <figure className="image-box">
                      <img
                        src="/assets/Image/home_page/Stories-that-shift-perspective.jpg" alt=""
                      />
                    </figure>
                    <div className="lower-content">
                      <div className="inner">
                        <div className="icon-box">
                          <img
                            className="icon-04"
                            src="/assets/images/icon/Stories-that-shift-perspective.png"
                          ></img>
                        </div>
                        <h3 style={{ textAlign: "left" }}>
                          
                        Intelligence-Based Insights
                        
                        </h3>
                        <p style={{ textAlign: "left" }}>
                        At Blitz Insights, we harness the power of intelligence-based insights to propel your business forward
                        </p>
                        <br />
                        <br />
                        <br />
                        
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12 service-block">
                <div
                  className="service-block-two wow fadeInUp animated"
                  data-wow-delay="600ms"
                  data-wow-duration="1500ms"
                >
                  <div className="inner-box  p_relative pt-4">
                    <figure className="image-box">
                      <img
                        src="/assets/Image/home_page/Translating-learning-exercise-into-long-term-knowledge.jpg" alt="/"
                      />
                    </figure>
                    <div className="lower-content">
                      <div className="inner">
                        <div className="icon-box">
                          <img
                            className="icon-04"
                            src="/assets/images/icon/Translating-learning-exercise-into-long-term-knowledge.png"
                          ></img>
                        </div>
                        <h3 style={{ textAlign: "left" }}>
                         
                        Target your audience
                          
                        </h3>
                        <p style={{ textAlign: "left" }}>
                        We utilize advanced analytics tools and market research to identify and engage your specific target audience, ensuring that your website resonates with them and drives meaningful engagement and results.
                        </p>
                        

                        
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
          <br /><br />

        <div className="auto-container">
          <div className="sec-title centred mb_50">
            <span className="sub-title">
           <h1> We offer a wide range of services and Insights</h1>
            </span>
            <p><h2>
              {/* <br />Blitz Learning Technologies. */}
              Our services are aligned with your strategic decision making areas
              </h2></p>
            {/* <h2>
                Consistent ability to deliver rapid, accurate and most immersive
                learning experience
              </h2> */}
          </div>
          <div className="row clearfix">
            <div className="col-lg-4 col-md-6 col-sm-12 service-block">
              <div
                className="service-block-two wow fadeInUp animated"
                data-wow-delay="00ms"
                data-wow-duration="1500ms"
              >
                <div className="inner-box  p_relative pt-4" >
                {/* style={{ padding: '10px', margin: '10px', width: '600px' }} */}
                  <figure className="image-box">
                    <img src="/assets/Image/home_page/market.jpg" alt="" />
                  </figure>
                  <div className="lower-content">
                    <div className="inner">
                      <div className="icon-box">
                        <img
                          className="icon-04"
                          src="/assets/images/icon/custom e-learning .png"
                        ></img>
                      </div>
                      <h3 style={{ textAlign: "left" }}>
                        <Link href="/market">
                        Market insights
                        </Link>
                      </h3>
                      <p style={{ textAlign: "left" }}>
                      Our team dives deep and asks all the tough questions you need to ask to achieve your objectives.
                      The data-driven deliverable is a detailed assessment report that will include a thorough understanding and
                       evaluation of opportunities and risks in the market of your interest.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 service-block">
              <div
                className="service-block-two wow fadeInUp animated"
                data-wow-delay="300ms"
                data-wow-duration="1500ms"
              >
                <div className="inner-box  p_relative pt-4">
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
                          className="icon-04"
                          src="/assets/images/icon/content services .png"
                        ></img>
                      </div>
                      <h3 style={{ textAlign: "left" }}>
                        <Link href="/customer">
                        Customer insights
                        </Link>
                      </h3>
                      <p style={{ textAlign: "left" }}>
                      We take market research a step further and dive deep into customer discovery in order to develop product-market fit.
                      <br/> It helps you build a marketing and sales process tailored to your audience.
                        
                      </p>
                      <br />
                      
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 service-block">
              <div
                className="service-block-two wow fadeInUp animated"
                data-wow-delay="600ms"
                data-wow-duration="1500ms"
              >
                <div className="inner-box  p_relative pt-4" >
                {/* style={{ padding: '20px', margin: '10px', width: '600px' }} */}
                  <figure className="image-box">
                    <img
                      src="/assets/Image/home_page/brand.jpg"
                      alt="/"
                    />
                  </figure>
                  <div className="lower-content">
                    <div className="inner">
                      <div className="icon-box">
                        <img
                          className="icon-04"
                          src="/assets/images/new-icon/Vdo Production.png"
                        ></img>
                      </div>
                      <h3 style={{ textAlign: "left" }}>
                        <Link href="/brand">
                        Brand insights
                        </Link>
                      </h3>
                      <p style={{ textAlign: "left" }}>
                      We transform complex data into actionable brand strategies, helping businesses amplify their market presence. 
                      Our tailored insights empower brands to connect with their audience and drive growth effectively.
                      </p>
                      <br/>
                      <br/>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 service-block">
              <div
                className="service-block-two wow fadeInUp animated"
                data-wow-delay="600ms"
                data-wow-duration="1500ms"
              >
                <div className="inner-box  p_relative pt-4" >
                  <figure className="image-box">
                    <img src="/assets/Image/home_page/competitive.jpg" alt="/" />
                  </figure>
                  <div className="lower-content  p_relative pt-4">
                    <div className="inner">
                      <div className="icon-box">
                        <img
                          className="icon-04"
                          src="/assets/images/New-Images/learning consulting.png"
                        ></img>
                      </div>
                      <h3 style={{ textAlign: "left" }}>
                        <Link href="/competitive">
                        Competitive insights
                        </Link>
                      </h3>
                      <p style={{ textAlign: "left" }}>
                      Our team deliver cutting-edge competitive insights to empower businesses with the knowledge needed to stay ahead in the market. 
                      Our comprehensive analysis and strategic recommendations help you make informed decisions and achieve sustainable growth.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 service-block">
              <div
                className="service-block-two wow fadeInUp animated"
                data-wow-delay="600ms"
                data-wow-duration="1500ms"
              >
                <div className="inner-box  p_relative pt-4" >
                  <figure className="image-box">
                    <img src="/assets/Image/home_page/winloss.jpg" alt="/" />
                  </figure>
                  <div className="lower-content  p_relative pt-4">
                    <div className="inner">
                      <div className="icon-box">
                        <img
                          className="icon-04"
                          src="/assets/images/New-Images/team.png"
                        ></img>
                      </div>
                      <h3 style={{ textAlign: "left" }}>
                        <Link href="/winloss">
                        Win/loss insights
                        </Link>
                      </h3>
                      <p style={{ textAlign: "left" }}>
                     We provides in-depth Win/Loss analysis to help businesses understand their competitive landscape and improve strategies.
                       Our actionable insights drive better decision-making and enhance overall performance.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>


            <div className="col-lg-4 col-md-6 col-sm-12 service-block">
              <div
                className="service-block-two wow fadeInUp animated"
                data-wow-delay="600ms"
                data-wow-duration="1500ms"
              >
                <div className="inner-box  p_relative pt-4" >
                  <figure className="image-box">
                    <img src="/assets/Image/home_page/social-media.jpg" alt="/" />
                  </figure>
                  <div className="lower-content  p_relative pt-4">
                    <div className="inner">
                      <div className="icon-box">
                        <img
                          className="icon-04"
                          src="/assets/images/New-Images/icon-2.png"
                        ></img>
                      </div>
                      <h3 style={{ textAlign: "left" }}>
                        <Link href="/socialmeadia">
                        Social media insights
                        </Link>
                      </h3>
                      <p style={{ textAlign: "left" }}>
                      We transform raw social media data into actionable strategies, 
                      empowering businesses to connect and engage with their audiences effectively.
                     Our cutting-edge analytics provide deep insights to drive impactful decisions and foster growth.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </section>
   
    </>
  );
}
