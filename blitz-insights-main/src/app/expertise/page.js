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
            <Layout headerStyle={2} footerStyle={1} breadcrumbTitle="Expertise">
                <div>
                    {/* news-style-two */}
                    <section className="news-style-two blog-grid pt_30 pb_50">
                        <div className="auto-container">
                            <div className="row clearfix">
                                <div className="col-lg-12 col-md-6 col-sm-12 news-block">
                                    <div className="news-block-two wow fadeInUp animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                        <div className="inner-box">
                                            <figure className="image-box"><Link href="/generationengine"><img src="/assets/expertise/engine.jpg" alt="" /></Link></figure>
                                            <div className="lower-content">
                                                <div className="inner">
                                                    {/* <span className="post-date">27 December</span> */}
                                                    <h1><Link href="/generationengine">Blitz Insights generation engine©</Link></h1>
                                                   <p><h3>Our unique and proprietary “H-shaped BI insights generation engine©” allows us to offer the next step in insight-led decision-making process.</h3></p>
                                                   <p>What is happening?<br/>
Why it is happening?<br/>
What is Action enabled for decision making?</p>
                                                    <div className="btn-box">
                                                        <Link href="/generationengine" className="theme-btn-one">Read More</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="auto-container">
                            <div className="row clearfix">
                                <div className="col-lg-12 col-md-6 col-sm-12 news-block">
                                    <div className="news-block-two wow fadeInUp animated" data-wow-delay="300ms" data-wow-duration="1500ms">
                                        <div className="inner-box">
                                            <figure className="image-box"><Link href="/growthengine"><img src="/assets/expertise/gengine.jpg" alt="" /></Link></figure>
                                            <div className="lower-content">
                                                <div className="inner">
                                                    {/* <span className="post-date">14 APRIL</span> */}
                                                    <h1><Link href="/growthengine">BI growth engine©</Link></h1>
                                                  
                                                    <p><h3>By leveraging our team, process, and unique business model we help brands build and scale a
                                                         business while avoiding the same pitfalls that so many companies before them hit.</h3></p>
                                                         <p>“Discovery to Growth to Scale”<br/>
                                                         Growth challenges that brands face<br/>
                                                         BI growth engine© helps you scale</p>
                                                    <div className="btn-box">
                                                        <Link href="/growthengine" className="theme-btn-one">Read More</Link>
                                                    </div>
                                                </div>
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