import Link from "next/link";

export default function WhyChooseUs() {
  return (
    <>
      <section className="chooseus-section p_relative bg-color-2 mt-0 pt-0">
        <div
          className="pattern-layer"
          style={{ backgroundImage: "url(assets/images/shape/shape-13.png)" }}
        ></div>
        <div
          className="bg-layer"
          style={{ backgroundImage: "url(/assets/Image/home_page/whyus.jpg)" }}
        ></div>
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-5 col-md-12 col-sm-12 content-column">
              <div className="content_block_two">
                <div className="content-box p_relative">
                  <div className="sec-title light mb_45">
                    <span className="sub-title">
                    Know how we help brands scale their business
                    </span>
                 {/*   <h2>We provide tailored</h2>

                     <h2>& individualized learning experiences</h2>
                    <p>
                    Blitz Learning Technologies, an eLearning development company, focuses on creating great learning experiences with new ideas and eLearning technology. Our commitment to delivering tailored solutions is underlined by three key principles.
                      <br />
                      <strong>Customization:</strong> We tailor learning
                      experiences to individual needs using advanced eLearning
                      development.
                      <br />
                      <strong>Technology integration:</strong> Modern eLearning
                      technology enriches our educational approach.
                      <br />
                      <strong>Performance focus:</strong> Our goal is to enhance
                      business performance through effective learning with
                      cutting-edge eLearning technology.
                    </p> */}
                  </div>
                  <div className="inner-box">
                    <div className="single-item">
                      <div className="icon-box">
                        <i className="icon-11"></i>
                      </div>
                      <h3>Data analytics</h3>
                      <p>
                      Blitz Insights analyze and interpret large volumes of data to gain insights and help brands make informed decisions. Our team of professionals assist you in Data analysis and modeling, Data visualization and, reporting.
                      </p>
                    </div>
                    <div className="single-item">
                      <div className="icon-box">
                        <i className="icon-11"></i>
                      </div>
                      <h3>What is BI insights generation engine© ?</h3>
                      <p>
                      Our unique and proprietary “H-shaped BI insights generation engine©” allows us to offer the next step in insight-led decision-making process.Navigate to About us Know More
                      </p>
                    </div>
                    <div className="single-item">
                      <div className="icon-box">
                        <i className="icon-11"></i>
                      </div>
                      <h3>How Blitz Insights help us to grow?</h3>
                      <p>
                      Our expertise in data analysis allows us to identify untapped opportunities, understand customer behavior, and make informed decisions that align with your business goals, ultimately leading to sustainable growth and success.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="outer-box">
          <h2>
            Looking for the best
            <br /> Market Research?
          </h2>
          <Link href="/contact" className="theme-btn-one">
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}
