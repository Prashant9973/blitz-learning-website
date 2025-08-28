"use client";
import Layout from "../components/layout/Layout"
import Link from "next/link"
import RootLayout from '../RootLayout';
// import '../main.css'

export default function Home() {
   
    return (
        <>
        <RootLayout
            title="Blog | Custom eLearning Services Company - Blitz Learning Technologies"
            description="Transform your team with Blitz Learning service- your go-to custom eLearning solutions company. Elevate skills and efficiency with tailored courses."
        >
            {/* Content of the page */}
        </RootLayout>
            <Layout headerStyle={2} footerStyle={1} breadcrumbTitle="Blogs">
                <div>
                    {/* news-style-two */}
                    <section className="news-style-two blog-grid pt_50 pb_50">
                        <div className="auto-container">
                            <div className="row clearfix">


                            <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                    <div className="news-block-two wow fadeInUp animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                        <div className="inner-box">
                                            <figure className="image-box"><Link href="/blog/unveiling-definitive-manual-interactive-courses-tailored-custom-elearning-solutions" target="_blank"><img src="/assets/images/Blog/16d.jpg" alt="" /></Link></figure>
                                            <div className="lower-content">
                                                <div className="inner">
                                                    <span className="post-date">16 May</span>
                                                    <h3><Link href="/blog/unveiling-definitive-manual-interactive-courses-tailored-custom-elearning-solutions" target="_blank">Unveiling the Definitive Manual for Interactive Courses via Tailored Custom eLearning Solutions</Link></h3>
                                                    <p>In today's fast-paced world, learning has transcended traditional...</p>
                                                    <div className="btn-box">
                                                        <Link href="/blog/unveiling-definitive-manual-interactive-courses-tailored-custom-elearning-solutions" target="_blank" className="theme-btn-one">Read More</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                    <div className="news-block-two wow fadeInUp animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                        <div className="inner-box">
                                            <figure className="image-box"><Link href="/blog/navigating-alpha-beta-old-stages-eLearning-development" target="_blank"><img src="/assets/images/Blog/blog-may-06.png" alt="" /></Link></figure>
                                            <div className="lower-content">
                                                <div className="inner">
                                                    <span className="post-date">06 May</span>
                                                    <h3><Link href="/blog/navigating-alpha-beta-old-stages-eLearning-development" target="_blank">Navigating the alpha, beta, and gold stages in eLearning development</Link></h3>
                                                    <p>In the ever-evolving landscape of education, eLearning has emerged as a formidable force, offering ...</p>
                                                    <div className="btn-box">
                                                        <Link href="/blog/navigating-alpha-beta-old-stages-eLearning-development" target="_blank" className="theme-btn-one">Read More</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>



                            <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                    <div className="news-block-two wow fadeInUp animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                        <div className="inner-box">
                                            <figure className="image-box"><Link href="/blog/crafting-high-impact-micro-learning-nuggets-busy-learners" target="_blank"><img src="/assets/images/Blog/blog-apr-30.jpg" alt="" /></Link></figure>
                                            <div className="lower-content">
                                                <div className="inner">
                                                    <span className="post-date">30 April</span>
                                                    <h3><Link href="/blog/crafting-high-impact-micro-learning-nuggets-busy-learners" target="_blank">Crafting high-impact micro learning nuggets for busy learners</Link></h3>
                                                    <p>In today's fast-paced world, where time is a luxury, traditional methods of learning...</p>
                                                    <div className="btn-box">
                                                        <Link href="/blog/crafting-high-impact-micro-learning-nuggets-busy-learners" target="_blank" className="theme-btn-one">Read More</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                            <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                    <div className="news-block-two wow fadeInUp animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                        <div className="inner-box">
                                            <figure className="image-box"><Link href="/blog/boost-engagement-interactive-gamification-elearning" target="_blank"><img src="/assets/images/Blog/blog-apr-18.jpg" alt="" /></Link></figure>
                                            <div className="lower-content">
                                                <div className="inner">
                                                    <span className="post-date">19 April</span>
                                                    <h3><Link href="/blog/boost-engagement-interactive-gamification-elearning" target="_blank">Boost engagement with interactive gamification in eLearning</Link></h3>
                                                    <p>In the realm of online education, engagement is key. Without it, learners can easily lose interest...</p>
                                                    <div className="btn-box">
                                                        <Link href="/blog/boost-engagement-interactive-gamification-elearning" target="_blank" className="theme-btn-one">Read More</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                                    <div className="news-block-two wow fadeInUp animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                        <div className="inner-box">
                                            <figure className="image-box"><Link href="/blog/elearning-design-flaws-hampering-knowledge-retention" target="_blank"><img src="/assets/images/Blog/blog image.jpg" alt="" /></Link></figure>
                                            <div className="lower-content">
                                                <div className="inner">
                                                    <span className="post-date">19 March</span>
                                                    <h3><Link href="/blog/elearning-design-flaws-hampering-knowledge-retention" target="_blank">Revamped: 5 eLearning design flaws hampering knowledge retention</Link></h3>
                                                    <p>In an era where digital platforms dominate the educational landscape, eLearning has emerged as a pivotal...</p>
                                                    <div className="btn-box">
                                                        <Link href="/blog/elearning-design-flaws-hampering-knowledge-retention" target="_blank" className="theme-btn-one">Read More</Link>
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
    )
}