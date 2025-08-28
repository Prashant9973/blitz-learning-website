'use client'
import Link from "next/link"
import '../../main.css'
export default function Breadcrumb({ breadcrumbTitle }) {



    return (
        <>
            {console.log(breadcrumbTitle)}
            <section className="page-title centred">
                <div className="bg-layer"
                    style={{
                        backgroundImage: breadcrumbTitle === "Our Services" ? 'url(/assets/services/services.jpg)' :
                            breadcrumbTitle === "Customer Insights" ? 'url(/assets/header-images/customerinsights.jpg)' :
                            breadcrumbTitle === "Market Insights" ? 'url(/assets/header-images/market.jpg)' :
                            breadcrumbTitle === "Brand Insights" ? 'url(/assets/header-images/brandin.jpg)' :
                            breadcrumbTitle === "Competitive Insights" ? 'url(/assets/header-images/competitive.jpg)' :
                            breadcrumbTitle === "Win/Loss Insights" ? 'url(/assets/header-images/winl.webp)' :
                            breadcrumbTitle === "Social Media Insights" ? 'url(/assets/header-images/social.jpg)' :
                            breadcrumbTitle === "Methodology" ? 'url(/assets/header-images/content_services.mp4)' :
                            breadcrumbTitle === "Why Us" ? 'url(/assets/header-images/why.jpg)' :
                            breadcrumbTitle === "About Us" ? 'url(/assets/about/about.jpg)' :
                            breadcrumbTitle === "Get In Touch" ? 'url(/assets/header-images/contact.jpg)' :
                            breadcrumbTitle === "Blogs" ? 'url(/assets/header-images/blog.jpg)' :
                            breadcrumbTitle === "Our Work" ? 'url(/assets/work/work.jpg)' :
                            breadcrumbTitle === "Expertise" ? 'url(/assets/expertise/bgexpert.jpg)' :
                            breadcrumbTitle === "BI generation engine©" ? 'url(/assets/expertise/gen_engine.jpg)' :
                            breadcrumbTitle === "BI growth engine©" ? 'url(/assets/expertise/growthengine.jpg)' :
                         {/*   breadcrumbTitle === "Career" ? 'url(/assets/header-images/career.jpg)' :
                            breadcrumbTitle === "Privacy Policy" ? 'url(/assets/header-images/Privacy-Policy-1.jpg)' :
                            breadcrumbTitle === "Our Team" ? 'url(/assets/header-images/Our-team5.jpg)' : 
                                                        'none' */}
                    }}

                >
                    {breadcrumbTitle === "Customer Insights" && (
                        <video autoPlay loop muted className="bg-video">
                            <source src="/assets/header-images/customerinsights.jpg" type="img" class="responsive" />
                            Your browser does not support the video tag.
                        </video>
                    )}

                       {breadcrumbTitle === "Market Insights" && (
                        <video autoPlay loop muted className="bg-video">
                            <source src="/assets/header-images/market.jpg" type="img" />
                            Your browser does not support the video tag.
                        </video>
                    )}

                       {breadcrumbTitle === "Brand Insights" && (
                        <video autoPlay loop muted className="bg-video">
                            <source src="/assets/header-images/brandin.jpg" type="img" />
                            Your browser does not support the video tag.
                        </video>
                    )}

                         {breadcrumbTitle === "Competitive Insights" && (
                        <video autoPlay loop muted className="bg-video">
                            <source src="/assets/header-images/competitive.jpg" type="img" />
                            Your browser does not support the video tag.
                        </video>
                    )}

                         {breadcrumbTitle === "Win/Loss Insights" && (
                        <video autoPlay loop muted className="bg-video">
                            <source src="/assets/header-images/winloss.jpg" type="img" />
                            Your browser does not support the video tag.
                        </video>
                    )}

                    {breadcrumbTitle === "Social Media Insights" && (
                        <video autoPlay loop muted className="bg-video">
                            <source src="/assets/header-images/social.jpg" type="img" />
                            Your browser does not support the video tag.
                        </video>
                    )}             

                    {breadcrumbTitle === "Methodology" && (
                        <video autoPlay loop muted className="bg-video">
                            <source src="/assets/header-images/Content Services.mp4" type="video/mp4" class="responsive" />
                            Your browser does not support the video tag.
                        </video>
                    )}

                    {breadcrumbTitle === "Video Production" && (
                        <video autoPlay loop muted className="bg-video">
                            <source src="/assets/header-images/Video Production.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    )}

                    {breadcrumbTitle === "Learning Consulting" && (
                        <video autoPlay loop muted className="bg-video">
                            <source src="/assets/header-images/Learning Consulting.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    )}

                </div>
                <div className="auto-container">
                    <div className="content-box">
                        <h1 className="" style={{ color: '#1e0f2c' }}>{breadcrumbTitle}</h1>
                        <ul className="bread-crumb clearfix">
                            <li><Link href="/">Home</Link></li>
                            <li>{breadcrumbTitle}</li>
                        </ul>
                    </div>
                </div>
            </section>

        </>
    )
}
