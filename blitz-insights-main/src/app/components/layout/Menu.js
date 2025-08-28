'use client'
import Link from "next/link"
import { useRouter } from 'next/router';

export default function Menu() {
    //  const router = useRouter()

    return (
        <>

            <ul className="navigation clearfix">

                <li ><Link href="/">Home</Link></li>

                <li className="dropdown"><Link href="/about-us">About Us</Link>
                <ul>
                    <li><Link href="/methodology">Methodology</Link></li>
                    </ul>
                </li>
                
               
                <li className="dropdown"><Link href="/service">Services</Link>
                    <ul>
                        <li><Link href="/customer">Customer Insights</Link></li> 
                        <li><Link href="/market">Market <span style={{textTransform: 'lowercase'}}></span>Insights</Link></li>
                        <li><Link href="/brand">Brand Insights </Link></li>
                        <li><Link href="/competitive">Competitive Insights</Link></li>
                        <li><Link href="/winloss">Win/Loss Insights</Link></li>
                        <li><Link href="/socialmeadia">Social Media Insights</Link></li>
                    </ul>
                </li>

                <li className=""><Link href="/why-us">Why Us</Link></li>

                <li className=""><Link href="/our-works">Our Work</Link> </li>

                <li className="dropdown"><Link href="/expertise">Expertise</Link>
                <ul>
                        <li><Link href="/generationengine">BI insights generation engine©</Link></li>
                        <li><Link href="/growthengine">BI growth engine©</Link></li>
                    </ul>
                </li>

                <li><Link href="/contact">Contact</Link></li>

            </ul>
        </>
    )
}
