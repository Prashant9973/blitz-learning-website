import Link from "next/link";
import "../../../main.css";
import "../../../project.css";
export default function Cases() {
  return (
    <>
      <section className="feature-section pt-5 pb-5 centred bg-color-">
        <div className="pattern-layer">
          <div
            className="pattern-1"
            style={{ backgroundImage: "url(assets/images/shape/shape-2.png)" }}
          ></div>
          <div
            className="pattern-2"
            style={{ backgroundImage: "url(assets/images/shape/shape-3.png)" }}
          ></div>
        </div>
        <div className="auto-container">
          <div className="sec-title mb_50">
            <span className="sub-title"><h1>RECENT WORKS</h1></span>
            <h2>Let's see our Recent & popular completed projects</h2>
          </div>
          <div className="row clearfix">
            <div className="col-lg-4 col-md-6 col-sm-12 feature-block">
              <div
                className="feature-block-one wow fadeInUp animated"
                data-wow-delay="00ms"
                data-wow-duration="1500ms"
              >
                <div className="inner-box p_relative pt-4">
                  <figure className="image-box">
                    <img
                      src="/assets/images/our-works/analysiscomp.jpg"
                      alt=""
                    />
                  </figure>
                  <div className="lower-content">
                    {/* <div className="icon-box"><i className="icon-7"></i></div> */}
                    <h3>
                      <Link href="/our-works">
                        Analysis Competitors
                      </Link>
                    </h3>
                    <br />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 feature-block">
              <div
                className="feature-block-one wow fadeInUp animated"
                data-wow-delay="300ms"
                data-wow-duration="1500ms"
              >
                <div className="inner-box p_relative pt-4">
                  <figure className="image-box">
                    <img
                      src="/assets/images/our-works/workload.jpg"
                      alt=""
                    />
                  </figure>
                  <div className="lower-content">
                    {/* <div className="icon-box"><i className="icon-8"></i></div> */}
                    <h3>
                      <Link href="/our-works">
                        Workload Automation
                      </Link>
                    </h3>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 feature-block">
              <div
                className="feature-block-one wow fadeInUp animated"
                data-wow-delay="600ms"
                data-wow-duration="1500ms"
              >
                <div className="inner-box p_relative pt-4">
                  <figure className="image-box">
                    <img
                      src="/assets/images/our-works/transfer.jpg"
                      alt=""
                    />
                  </figure>
                  <div className="lower-content">
                    {/* <div className="icon-box"><i className="icon-9"></i></div> */}
                    <h3>
                      <Link href="/our-work">
                        File Transfers
                      </Link>
                    </h3>
                    <br />
                  </div>
                </div>
              </div>
            </div>

            {/* <div className="col-lg-4 col-md-6 col-sm-12 feature-block mt-5">
                        <div className="feature-block-one wow fadeInUp animated" data-wow-delay="600ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <figure className="image-box"><img src="/assets/images/our-works/content development 410x280.jpg" alt="" /></figure>
                            <div className="lower-content">
                            <h3><Link href="/our-works/content-development-web-based-training-localization-workplace-hazards-and-safety">Content Development, Web-Based Training, Localization| Workplace Hazards and Safety</Link></h3>
                            <p>Branding, Design</p>
                            </div>
                        </div>
                        </div>
                       
                    </div> */}

            {/* <div className="col-lg-4 col-md-6 col-sm-12 feature-block mt-5">
                        <div className="feature-block-one wow fadeInUp animated" data-wow-delay="600ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <figure className="image-box"><img src="/assets/images/our-works/our-work-55.jpg" alt="" /></figure>
                            <div className="lower-content">
                            <h3><Link href="/our-works/web-based-training-and-localization-product-training">Web-Based Training and Localization| Product Training</Link></h3>
                            <p>Branding, Design</p>
                            <br />
                            </div>
                        </div>
                        </div>
                       
                    </div> */}
            {/* <div className="col-lg-4 col-md-6 col-sm-12 feature-block mt-5">
                        <div className="feature-block-one wow fadeInUp animated" data-wow-delay="600ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <figure className="image-box"><img src="/assets/images/our-works/scenario based training 410x280.jpg" alt="" /></figure>
                            <div className="lower-content">
                            <h3><Link href="/our-works/scenario-based-trainingworkplace-integrity">Scenario-Based Training| Workplace Integrity</Link></h3>
                            <p>Branding, Design</p>
                            <br />
                            <br />
                            
                            </div>
                        </div>
                        </div>
                       
                    </div> */}
            <div className="more-btn mt_50">
              <Link href="/our-works" className="theme-btn-one">
                See more{" "}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
