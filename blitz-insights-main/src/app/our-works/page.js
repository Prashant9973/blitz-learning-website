"use client";
import Layout from "../components/layout/Layout"
import Link from "next/link"
import RootLayout from '../RootLayout';
export default function Home() {

    return (
        <>
         <RootLayout
            title="Our Works | Custom eLearning Services Company - Blitz Learning Technologies"
            description="Transform your team with Blitz Learning service- your go-to custom eLearning solutions company. Elevate skills and efficiency with tailored courses."
        >
            {/* Content of the page */}
        </RootLayout>
            <Layout headerStyle={2} footerStyle={1} breadcrumbTitle="Our Work">
                <div>
                    {/* news-style-two */}
                    <section className="news-style-two blog-grid pt_30 pb_50">
                        <div className="auto-container">
                            <div className="row clearfix">
                                <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                    <div className="news-block-two wow fadeInUp animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                        <div className="inner-box">
                                            <figure className="image-box"><Link href="/our-works"><img src="/assets/images/our-works/analysiscomp.jpg" alt="" /></Link></figure>
                                            <div className="lower-content">
                                                <div className="inner">
                                                    {/* <span className="post-date">27 December</span> */}
                                                    <h3><Link href="/our-works">Analysis Competitors</Link></h3>
                                                    <p>Our development team at Blitz Insights conducts thorough research on your key competitors, 
                                                        analyzing their online presence and strategies to help you gain a competitive edge in the market.</p>
                                                    <div className="btn-box">
                                                        <Link href="/our-works" className="theme-btn-one">Read More</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                    <div className="news-block-two wow fadeInUp animated" data-wow-delay="300ms" data-wow-duration="1500ms">
                                        <div className="inner-box">
                                            <figure className="image-box"><Link href="/our-works"><img src="/assets/images/our-works/workload.jpg" alt="" /></Link></figure>
                                            <div className="lower-content">
                                                <div className="inner">
                                                    {/* <span className="post-date">14 APRIL</span> */}
                                                    <h3><Link href="/our-works">Workload Automation</Link></h3>
                                                  
                                                    <p>we offer advanced Workload Automation as a key feature of our services.
                                                         Our solution involves the use of cutting-edge software tools to automate, schedule, and manage complex workflows and tasks across various systems and applications.</p>
                                                    <div className="btn-box">
                                                        <Link href="/our-works" className="theme-btn-one">Read More</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                    <div className="news-block-two wow fadeInUp animated" data-wow-delay="600ms" data-wow-duration="1500ms">
                                        <div className="inner-box">
                                            <figure className="image-box"><Link href="/our-works"><img src="/assets/images/our-works/transfer.jpg" alt="" /></Link></figure>
                                            <div className="lower-content">
                                                <div className="inner">
                                                    {/* <span className="post-date">13 APRIL</span> */}
                                                    <h3><Link href="/our-works">File Transfers</Link></h3>
                                                   
                                                    <p>we offer robust File Transfer solutions as a key feature of our services. 
                                                        Our secure and efficient file transfer capabilities ensure that your data moves swiftly and safely between systems, applications, and partners</p>
                                                    <br />
                                                    <div className="btn-box">
                                                        <Link href="/our-works" className="theme-btn-one">Read More</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                    <div className="news-block-two wow fadeInUp animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                        <div className="inner-box">
                                            <figure className="image-box"><Link href="/our-works"><img src="/assets/images/our-works/invoice.jpg" alt="/" /></Link></figure>
                                            <div className="lower-content">
                                                <div className="inner">
                                                    {/* <span className="post-date">12 APRIL</span> */}
                                                    <h3><Link href="/our-works">Invoice data</Link></h3>
                                                   
                                                    <p>we offer comprehensive Invoice Data Management solutions as a key feature of our services.
                                                         Our cutting-edge tools and methodologies ensure that your invoicing processes are accurate, efficient, and secure.</p>
                                                    <div className="btn-box">
                                                        <Link href="/our-works" className="theme-btn-one">Read More</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                    <div className="news-block-two wow fadeInUp animated" data-wow-delay="300ms" data-wow-duration="1500ms">
                                        <div className="inner-box">
                                            <figure className="image-box"><Link href="/our-works"><img src="/assets/images/our-works/chatbot.jpg" alt="" /></Link></figure>
                                            <div className="lower-content">
                                                <div className="inner">
                                                    {/* <span className="post-date">12 APRIL</span> */}
                                                    <h3><Link href="/our-works">ChatBots Creation</Link></h3>
                                                    
                                                    <p>we offer advanced ChatBot Creation services as a key feature of our solutions. 
                                                        Our state-of-the-art chatbots provide seamless, 24/7 customer interaction, enhancing user experience and streamlining customer support.</p>
                                                    <br />
                                                    <div className="btn-box">
                                                        <Link href="/our-works" className="theme-btn-one">Read More</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                               
                                
                                
                            </div>

                        </div>
                    </section>
                    {/* news-style-two end */}
                </div>

            </Layout>
        </>
    )
}