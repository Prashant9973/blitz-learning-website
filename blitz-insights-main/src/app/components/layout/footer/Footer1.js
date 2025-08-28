import Link from "next/link"

export default function Footer1() {
    return (
        <>
            <footer className="main-footer">
                <div className="widget-section">
                    <div className="pattern-layer">
                        <div className="pattern-1" style={{ backgroundImage: 'url(assets/images/shape/shape-20.png)' }}></div>
                        <div className="pattern-2" style={{ backgroundImage: 'url(assets/images/shape/shape-21.png)' }}></div>
                    </div>
                    <div className="auto-container">
                        <div className="row clearfix">
                            <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                                <div className="logo-widget footer-widget">
                                    <figure className="logo">
                                    {/* footer */}
                                    <Link href="#">
                                        {/* <img src="/assets/Insights/insights-logo.png" alt="" /> */}
                                        <img src="/assets/Insights/insights-logo2.png" alt=""  width="200" height="100" />
                                    </Link>

                                    </figure>
                                    <div className="text mt-3">
                                    <p>
                                    We are a global, full-service market research firm dedicated to generating actionable insights to help you make informed business decisions. We enable our clients to achieve their strategic goals by making decisions which are driven by insights and intelligence.
                                    
                                    </p>
                                    {/* <p>We have a deep understanding of what drives learners into retaining knowledge and, we help businesses turn those driving forces into actions that helps retain the learning that is imparted through creativity.</p> */}
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                                <div className="links-widget footer-widget ml_50">
                                    <div className="widget-title">
                                    <h3>Quick Link</h3>
                                    </div>
                                    <div className="widget-content">
                                    <ul className="links-list clearfix">
                                        <li><Link href="/about-us">About Us</Link></li>
                                        <li><Link href="/service">Services</Link></li>
                                       {/*  <li><Link href="/career">Career</Link></li> */}
                                        {/* <li><Link href="/pricing-table">Pricing</Link></li> */}
                                        <li><Link href="/contact">Contact Us</Link></li>
                                    </ul>
                                    </div>
                                </div>
                                </div>

                                <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                                <div className="links-widget footer-widget ml_30">
                                    <div className="widget-title">
                                    <h3>Useful Links</h3>
                                    </div>
                                    <div className="widget-content">
                                    <ul className="links-list clearfix">
                                        <li><Link href="/why-us">Why Us</Link></li>
                                        <li><Link href="/our-works">Our Work</Link></li>
                                        {/* <li><Link href="/sitemap">Sitemap</Link></li> */}
                                         {/* <li><Link href="/our-team">Our Team</Link></li> */}
                                        {/*<li><Link href="#">Support</Link></li>
                                        <li><Link href="#">Disclaimer</Link></li>
                                        <li><Link href="/faq">Faq</Link></li> */}
                                    </ul>
                                    </div>
                                </div>
                                </div>

                                <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                                <div className="contact-widget footer-widget">
                                    <div className="widget-title">
                                    <h3>Contact</h3>
                                    </div>
                                    <div className="widget-content">
                                    {/* <p>Tincidunt neque pretium lectus donec risus.</p> */}
                                    <ul className="info-list clearfix">
                                        <li><i className="icon-23"></i>610, Tower B, iThum, Block A, Industrial Area, Sector 62, Noida, Uttar Pradesh</li>
                                        <li><i className="icon-3"></i><a href="mailto:Info@blitz-insights.com">Info@blitz-insights.com</a></li>
                                        <li><i className="icon-2"></i><Link href="tel:+911204316127">+91-1204316127</Link></li>
                                    </ul>
                                    </div>
                                </div>
                            </div>



                        </div>
                    </div>
                </div>
                <div className="footer-bottom centred">
                    <div className="auto-container">
                    <div className="copyright">
                        <p>
                        © Copyright 2024. Blitz Insights Pvt. Ltd.
                        </p>
                    </div>
                    </div>
                </div>
            </footer>

        </>
    )
}
      