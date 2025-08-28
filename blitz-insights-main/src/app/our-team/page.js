"use client";
import Layout from "../components/layout/Layout";
import TestimonialSlider1 from "../components/slider/TestimonialSlider1";
import Link from "next/link";
import RootLayout from "../RootLayout";
import "../main.css";
import "../tailwind.css";
export default function Home() {
  return (
    <>
      <RootLayout
        title="Our Team | Custom e-Learning Services Company - Blitz Learning Technologies"
        description="Transform your team with Blitz Learning service- your go-to custom e-learning solutions company. Elevate skills and efficiency with tailored courses."
      >
        {/* Content of the page */}
      </RootLayout>
      <Layout footerStyle={1}>
        {/* <section className="about-sections p_relative pb-0 mt-5"> */}

        <div className="row clearfix">
          <div className="col-lg-12 col-md-6 col-sm-12 service-block">
            <video
              className="image-services"
              loop
              muted
              autoPlay
              playsInline
              preload="false"
              // style={{ width: '300px', height: '200px' }}
            >
              <source
                src="/assets/animations/our-team-baner-2.mp4"
                type="video/mp4"
              />
            </video>
          </div>
        </div>

        <section class="max-w-screen-xl mx-auto py-10 px-1 lg:px-1">
          <div className="sec-title centred mt_0 mb_0">
            <span className="sub-title">Meet Our Leaders</span>
            <div class="fade_rule"></div>
          </div>
          {/* <hr class="hr-custom" /> */}
          {/* <p class="text-center text-xl text-gray-800">
            Our team consists only of the best talents
          </p> */}

          <div class="flex flex-col gap-6 mt-16">
            <div class="flex flex-col md:flex-row gap-6 mai-1">
              <div class="overflow-hidden img-2">
                <img src="/assets/our-team/R1.jpg" alt="" />
              </div>
              <div class=" p-8 lg:p-14 pt-4 team-member-1">
                <h3 class="text-2xl capitalize text-indigo-900 font-semibold heading">
                  Rajeev Suman
                </h3>
                <span class="inline-block  text-xl text-indigo-900 font-light description ">
                  Co-founder and VP of Global Delivery
                </span>
                <p class="text-indigo-900 opacity-75 leading-normal details text-justify">
                Rajeev has over 14 years of experience in research, advisory, and consulting. He is a technology enthusiast, a vivid reader, an occasional writer, and a business and technology consultant. He looks after delivery and operations and ensures optimum efficiency to drive business growth. He is the Co-founder of Blitz Learning Technologies.
                </p>
              </div>
            </div>
            <div class="flex flex-col md:flex-row gap-6 mai-4">
              <div class="p-8 lg:p-14 pt-4  team-member-4">
                <h3 class="text-2xl capitalize text-indigo-900 font-semibold heading">
                  Abhishek Kumar
                </h3>
                <span class="inline-block  text-xl text-indigo-900 font-light description ">
                  Co-founder and VP of Sales
                </span>
                <p class="text-indigo-900 opacity-75 leading-normal details text-justify">
                Abhishek holds 10 years of experience in eLearning industry. He has a penchant for sales and has worked with NetCom Learning, G-Cube, and NIIT, providing his sales acumen to bring in revenues. He is the Co-founder and a core member of the management at Blitz Learning Technologies and has been instrumental in bringing in premium logos for the company.
                </p>
              </div>
              <div class="overflow-hidden img-4">
                <img src="/assets/our-team/abhishek.jpg" alt="" />
              </div>
            </div>
          </div>
        </section>

        <section class="max-w-screen-xl mx-auto py-10 px-1 lg:px-1">
          <h2 class="text-4xl xl:text-4xl capitalize text-center text-indigo-900 font-bold">
            our team
          </h2>

          <hr class="mx-auto w-82 h-1 outline-0 border-0 bg-green-300 block mt-4 mb-6" />
          <p class="text-center text-xl text-gray-800">
            Our team consists only of the best talents
          </p>

          <div class="flex flex-col gap-6 mt-16">
            <div class="flex flex-col md:flex-row gap-6 mai-1">
              <div class="overflow-hidden img-2">
                <img src="/assets/our-team/11a.jpg" alt="" />
              </div>
              <div class=" p-8 lg:p-14 pt-4 team-member-1">
                <h3 class="text-2xl capitalize text-indigo-900 font-semibold heading">
                  Roshni Sarin
                </h3>
                <span class="inline-block capitalize text-xl text-indigo-900 font-light description ">
                  HR Executive - 2.5+ Years
                </span>
                <p class="text-indigo-900 opacity-75 leading-normal details text-justify">
                  As an HR Executive at Blitz Learning Technologies, my job role
                  is to manage the employee life cycle, that includes human
                  resource planning, recruitment, workplace management, and
                  keeping up-to-date with any policies that may affect the
                  company and its employees. My responsibility also includes
                  maximizing employee productivity and protecting the company
                  from any issues that may arise within the workforce.
                </p>
              </div>
            </div>
            <div class="flex flex-col md:flex-row gap-6 mai-4">
              <div class="p-8 lg:p-14 pt-4  team-member-4">
                <h3 class="text-2xl capitalize text-indigo-900 font-semibold heading">
                  Ram Bachan Yadav
                </h3>
                <span class="inline-block capitalize text-xl text-indigo-900 font-light description ">
                  Assistant Manager Media Development - 14+ Years
                </span>
                <p class="text-indigo-900 opacity-75 leading-normal details text-justify">
                  As Assistant Manager of Media Development at Blitz Learning
                  Technology, collaborating with subject matter experts and
                  Instructional designers, I help deliver effective eLearning
                  solutions that enhance workforce skills and achieve
                  organizational goals. I also oversee multimedia production,
                  ensuring our courses are engaging and meet industry standards.
                </p>
              </div>
              <div class="overflow-hidden img-4">
                <img src="/assets/our-team/10c.jpg" alt="" />
              </div>
            </div>

            <div class="flex flex-col md:flex-row gap-6 mai-1">
              <div class="overflow-hidden img-2">
                <img src="/assets/our-team/11b.jpg" alt="" />
              </div>
              <div class=" p-8 lg:p-14 pt-4 team-member-1">
                <h3 class="text-2xl capitalize text-indigo-900 font-semibold heading">
                  Neha Tyagi
                </h3>
                <span class="inline-block  text-xl text-indigo-900 font-light description ">
                  Head of Digital Marketing - 6+ Years
                </span>
                <p class="text-indigo-900 opacity-75 leading-normal details text-justify">
                  I am the Head of Digital Marketing in Blitz Learning
                  Technologies, with 6+ years of professional experience. I
                  oversee a comprehensive strategy covering SEO/SMO, local SEO,
                  Google Ads (PPC), and mobile app marketing. My responsibilities
                  include analyzing website traffic, optimizing SEO, and
                  creating high-impact landing pages for Google Ads campaigns. I
                  lead dynamic campaigns across digital platforms, leveraging
                  trends and technologies to connect meaningfully with our audience,
                  driving our growth.
                </p>
              </div>
            </div>

            <div class="flex flex-col md:flex-row gap-6 mai-4">
              <div class="p-8 lg:p-14 pt-4  team-member-4">
                <h3 class="text-2xl capitalize text-indigo-900 font-semibold heading">
                  Sangram Masih
                </h3>
                <span class="inline-block capitalize text-xl text-indigo-900 font-light description ">
                  Motion Graphics Animator - 7+ Years
                </span>
                <p class="text-indigo-900 opacity-75 leading-normal details text-justify">
                  As a Motion Graphic Designer at Blitz Learning Technologies
                  eLearning company, I bring visual storytelling to life
                  through dynamic animations and graphics, enhancing the
                  learning experience of all users. My role involves
                  conceptualizing and designing engaging motion graphics that
                  effectively communicate complex concepts and captivate
                  learners' attention. By leveraging my expertise in animation
                  and design, I contribute to creating visually appealing and
                  immersive eLearning content that facilitates knowledge
                  retention and engagement.
                </p>
              </div>
              <div class="overflow-hidden img-4">
                <img src="/assets/our-team/2a.jpg" alt="" />
              </div>
            </div>

            <div class="flex flex-col md:flex-row gap-6 mai-1">
              <div class="overflow-hidden img-2">
                <img src="/assets/our-team/9a.jpg" alt="" />
              </div>
              <div class=" p-8 lg:p-14 pt-4 team-member-1">
                <h3 class="text-2xl capitalize text-indigo-900 font-semibold heading">
                  Neha Khare
                </h3>
                <span class="inline-block text-xl text-indigo-900 font-light description ">
                  Head of Instructional Design - 1+ Years
                </span>
                <p class="text-indigo-900 opacity-75 leading-normal details text-justify">
                  As the Head of Instructional Design at Blitz Learning
                  Technologies, I craft engaging and effective learning
                  experiences that resonate with our learners' needs. My
                  responsibilities encompass devising creative instructional
                  approaches, integrating multimedia components, and ensuring
                  alignment with learning goals. By employing innovative
                  instructional design techniques, I enhance the learning
                  experience and uphold our courses to the highest standards of
                  quality and effectiveness.
                </p>
              </div>
            </div>

            <div class="flex flex-col md:flex-row gap-6 mai-4">
              <div class="p-8 lg:p-14 pt-4  team-member-4">
                <h3 class="text-2xl capitalize text-indigo-900 font-semibold heading">
                  Sawar Atwal
                </h3>
                <span class="inline-block capitalize text-xl text-indigo-900 font-light description ">
                  Graphics Designer – 1+ Years
                </span>
                <p class="text-indigo-900 opacity-75 leading-normal details text-justify">
                  I am a highly creative, motivated, diligent, and enthusiastic
                  Graphic Designer at Blitz Learning Technologies
                  eLearning company with a passion for crafting visually
                  appealing, professional content for a wide range of needs.
                  with exceptional skill level and experience in various
                  mediums, such as vector art, Lomography and collages. Highly
                  adept with programs in Adobe suite, such as InDesign,
                  Photoshop, Illustrator, Premiere and After Effects.
                </p>
              </div>
              <div class="overflow-hidden img-4">
                <img src="/assets/our-team/sawar.jpg" alt="" />
              </div>
            </div>

            <div class="flex flex-col md:flex-row gap-6 mai-1">
              <div class="overflow-hidden img-2">
                <img src="/assets/our-team/manoj1.jpg" alt="" />
              </div>
              <div class=" p-8 lg:p-14 pt-4 team-member-1">
                <h3 class="text-2xl capitalize text-indigo-900 font-semibold heading">
                  Manoj Shakya
                </h3>
                <span class="inline-block capitalize text-xl text-indigo-900 font-light description ">
                  Full Stack Developer - 2+ Years
                </span>
                <p class="text-indigo-900 opacity-75 leading-normal details text-justify">
                  At Blitz Learning Technologies, I am a Full Stack Developer,
                  my role revolves around crafting robust web applications that
                  prioritize seamless user experiences. I bring together my
                  expertise in front-end and back-end technologies to contribute
                  across the entire software development lifecycle.
                  Collaborating closely with diverse teams, I transform client
                  requirements into scalable solutions, seamlessly blending
                  responsive designs with efficient server-side functionalities.
                 
                </p>
              </div>
            </div>

            <div class="flex flex-col md:flex-row gap-6 mai-4">
              <div class="p-8 lg:p-14 pt-4  team-member-4">
                <h3 class="text-2xl capitalize text-indigo-900 font-semibold heading">
                  Priya Garg
                </h3>
                <span class="inline-block capitalize text-xl text-indigo-900 font-light description ">
                  Business Development Manager - 5+ Years
                </span>
                <p class="text-indigo-900 opacity-75 leading-normal details text-justify">
                  As a Business Development Manager at Blitz Learning
                  Technologies, I drive growth strategies and generate revenue
                  by closing B2B sales deals with clients across various
                  sectors. I leverage my expertise in lead generation, market
                  analysis, and relationship building to deliver value-added
                  online learning solutions that meet the client's unique needs
                  and goals. I have a track record of consistently exceeding
                  targets and increasing customer satisfaction and retention.
                </p>
              </div>
              <div class="overflow-hidden img-4">
                <img src="/assets/our-team/7a.jpg" alt="" />
              </div>
            </div>

            <div class="flex flex-col md:flex-row gap-6 mai-1">
              <div class="overflow-hidden img-2">
                <img src="/assets/our-team/11cc.jpg" alt="" />
              </div>
              <div class=" p-8 lg:p-14 pt-4 team-member-1">
                <h3 class="text-2xl capitalize text-indigo-900 font-semibold heading">
                  Shivendra Singh
                </h3>
                <span class="inline-block capitalize text-xl text-indigo-900 font-light description ">
                  Business Development Manager - 7+ Years
                </span>
                <p class="text-indigo-900 opacity-75 leading-normal details text-justify">
                  As Blitz Learning Technologies Business Development Manager,
                  I'm personable, driven, and knowledgeable with seven years of
                  experience in providing tailored recommendations to clients.
                  Generating leads and developing a database of qualified
                  leads. Lead management and Follow-ups engage with key clients.
                  and build long-term client relationships through emails to
                  generate repeat business.
                </p>
              </div>
            </div>

            <div class="flex flex-col md:flex-row gap-6 mai-4">
              <div class="p-8 lg:p-14 pt-4  team-member-4">
                <h3 class="text-2xl capitalize text-indigo-900 font-semibold heading">
                  Sunny Kumar
                </h3>
                <span class="inline-block capitalize text-xl text-indigo-900 font-light description ">
                  Business Development Executive - 6+ Years
                </span>
                <p class="text-indigo-900 opacity-75 leading-normal details text-justify">
                  As Blitz Learning Technologies' Business Development
                  Executive, I build data systems and pipelines by developing
                  and maintaining the prospect database through the sales
                  navigator on LinkedIn and running email campaigns. Generating
                  leads, developing a database of qualified leads, and then lead
                  management and follow-ups engage with key clients. Build
                  long-term client relationships through emails to generate
                  repeat business and referrals.
                </p>
              </div>
              <div class="overflow-hidden img-4">
                <img src="/assets/our-team/20b.jpg" alt="" />
              </div>
            </div>

            <div class="flex flex-col md:flex-row gap-6 mai-1">
              <div class="overflow-hidden img-2">
                <img src="/assets/our-team/6a.jpg" alt="" />
              </div>
              <div class=" p-8 lg:p-14 pt-4 team-member-1">
                <h3 class="text-2xl capitalize text-indigo-900 font-semibold heading">
                  Praveen Kumar
                </h3>
                <span class="inline-block capitalize text-xl text-indigo-900 font-light description ">
                  Business Development Executive - 3+ Years
                </span>
                <p class="text-indigo-900 opacity-75 leading-normal details text-justify">
                  In Blitz Learning Technologies' As a Business Development
                  Executive focused on B2B sales, my role typically involves
                  driving growth by identifying new business opportunities,
                  building and maintaining client relationships, and negotiating
                  deals that align with the company's objectives. Here are some
                  key responsibilities: Lead Generation, building strong
                  relationships with potential and existing clients and staying
                  updated on industry trends, competitor activities, and market
                  developments to identify new opportunities.
                </p>
              </div>
            </div>
            <div class="flex flex-col md:flex-row gap-6 mai-4">
              <div class="p-8 lg:p-14 pt-4  team-member-4">
                <h3 class="text-2xl capitalize text-indigo-900 font-semibold heading">
                  Manish Kumar
                </h3>
                <span class="inline-block capitalize text-xl text-indigo-900 font-light description ">
                  Business Development Executive - 6+ Years
                </span>
                <p class="text-indigo-900 opacity-75 leading-normal details text-justify">
                  As Blitz Learning Technologies' Business Development
                  Executive, I build data systems and pipelines by developing
                  and maintaining the prospect database through the sales
                  navigator on LinkedIn and running email campaigns. Generating
                  leads, developing a database of qualified leads, and then lead
                  management and follow-ups engage with key clients. Build
                  long-term client relationships through emails to generate
                  repeat business and referrals.
                </p>
              </div>
              <div class="overflow-hidden img-4">
                <img src="/assets/our-team/manish.jpg" alt="" />
              </div>
            </div>

            {/* <div class="flex flex-col md:flex-row gap-6 mai-1">
              <div class="overflow-hidden img-2">
                <img src="/assets/our-team/6a.jpg" alt="" />
              </div>
              <div class=" p-8 lg:p-14 pt-4 team-member-1">
                <h3 class="text-2xl capitalize text-indigo-900 font-semibold heading">
                  Ranjeet Kumar
                </h3>
                <span class="inline-block capitalize text-xl text-indigo-900 font-light description ">
                  Business Development Executive - 3+ Years
                </span>
                <p class="text-indigo-900 opacity-75 leading-normal details">
                  In Blitz Learning Technologies' As a Business Development
                  Executive focused on B2B sales, my role typically involves
                  driving growth by identifying new business opportunities,
                  building and maintaining client relationships, and negotiating
                  deals that align with the company's objectives. Here are some
                  key responsibilities: Lead Generation, Building strong
                  relationships with potential and existing clients and Staying
                  updated on industry trends, competitor activities, and market
                  developments to identify new opportunities.
                </p>
              </div>
            </div> */}
          </div>
          <div className="sec-title centred mt_70 mb_50">
            <span className="sub-title">
              The Vibrant Life of Blitz Learning Technologies
            </span>
            <p>
              At Blitz Learning Technologies, our approach extends beyond mere
              work. Our culture is alive with passion, joy, and a sense of
              adventure that makes every day an adventure. From working together
              on projects to having fun team activities, we bring energy and
              friendship into everything we do. But our commitment to growth
              doesn't end when the workday does. Step into our vibrant
              after-hours environment, where relaxation and enjoyment are
              encouraged. Whether it's hanging out with colleagues, trying new
              hobbies, or just chilling, we believe in a balanced life. If
              you're looking for a workplace that blends meaningful work with
              enjoyment and endless chances for personal and professional
              growth, Blitz Learning Technologies is your perfect destination!
            </p>
            {/* <h2>
                Consistent ability to deliver rapid, accurate and most immersive
                learning experience
              </h2> */}
            <div className="more-btn mt_40">
              <Link href="/contact" className="theme-btn-one">
                Join Our Team
              </Link>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
}
