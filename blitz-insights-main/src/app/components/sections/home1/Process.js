export default function Process() {
  return (
    <>
      <section className="about-sections p_relative pb-0 mt-3 mb-2">
        <div className="auto-container">
          <div className="sec-title text-center mb-1">
            <span className="sub-title ">Performance centric L&D model</span>
            <h2>
              {" "}
              A proven approach to transform your L&D initiatives into
              performance centric digital assets for enhanced and continuous
              learning.
            </h2>
          </div>
          <div className="row clearfix">
            <div className="col-lg-12 col-md-12 col-sm-12 image-column">
              <div className="image_block_one">
                <div className="image-box p_relative pr_50 mr_30">
                  <video
                    className="image-services-1"
                    loop
                    muted
                    autoPlay
                    playsInline
                    preload="false"
                    // style={{ width: '300px', height: '200px' }}
                  >
                    <source
                      src="/assets/animations/L&D-1.mp4"
                      type="video/mp4"
                    />
                  </video>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
