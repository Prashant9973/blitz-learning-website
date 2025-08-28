'use client'
import React, { useState } from 'react';
import axios from 'axios';
import Layout from "../../components/layout/Layout";
import Link from "next/link";
 import '../../main.css'
import RootLayout from '../../RootLayout';
export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    console.log(formData)

    try {
      // Make the Axios POST request http://localhost:2410/blogComments
      const response = await axios.post(
        'https://biltz-backend.vercel.app/blogComments', // Adjust the endpoint as needed
        formData,
        {
          headers: {
            'Content-Type': 'application/json',
          },
          withCredentials: false,
        }
      );

      // Handle the response as needed
      console.log('Server Response:', response.data);

      // Reset form data (if needed)
      setFormData({
        name: '',
        email: '',
        message: '',
      });
      setIsSubmitting(false);
      router.refresh();
      // Optionally, you can handle success or show a message to the user
    } catch (error) {
      // Handle errors
      console.error('Error posting data:', error);
    }
  };
  async function handleSubmit1(event) {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "15cf9264-6c64-493d-9d22-5c01c43df043");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
    });
    const result = await response.json();
    if (result.success) {
        console.log(result);
        alert("Data is submitted is sucessfully")
        document.getElementById("contact-form").reset();
       
    }
}
  return (
    <>
      <RootLayout
            title="boost-engagement-interactive-gamification-elearning"
            description="Transform your team with Blitz Learning service- your go-to custom eLearning solutions company. Elevate skills and efficiency with tailored courses."
        >
            {/* Content of the page */}
        </RootLayout>
      <Layout headerStyle={2} footerStyle={1} breadcrumbTitle="Blog">
        {/* sidebar-page-container */}
        <section className="sidebar-page-container pt_150 pb_150">
          <div className="auto-container">
            <div className="row clearfix">
              <div className="col-lg-8 col-md-12 col-sm-12 sidebar-side">
                <div className="blog-details-content">
                  <div className="news-block-one">
                    <div className="inner-box">
                      <div className="image-box">
                        <figure className="blog-images">
                          <img className="blog-img01" src="/assets/images/Blog/blog-apr-18.jpg" alt="" />
                        </figure>
                        <h2>
                          19<span>Apr</span>
                        </h2>
                      </div>
                      <div className="lower-content">
                        <ul className="post-info clearfix">
                        <li>
                            <i className="icon-21"></i>
                            <Link href="/blog">Admin</Link>
                          </li>
                          <li>
                            <i className="icon-22"></i>
                            <Link href="/blog">0 Comment</Link>
                          </li>
                        </ul>
                        <h2>
                        Boost Engagement with Interactive Gamification in eLearning
                        </h2>
                        <h4 className="blog-heading mt-2">Introduction :</h4>
                        <p className='blog-pragraph'>
                        In the realm of online education, engagement is key. Without it, learners can easily lose interest, motivation, and ultimately, the desire to continue their <a className="mailto-link" href="https://www.blitzlearning.in/blog/impact-generative-ai-edtech" target="_blank">educational journey</a>. As educators, it's our responsibility to keep learners engaged, motivated, and excited about the learning process. One powerful tool for achieving this is through interactive gamification in eLearning.
                       

                        </p>
                        
                        Here are some key points highlighting how interactive gamification can significantly boost engagement in eLearning:
                        <h4 className="blog-heading mt-2">Turning learning into play:</h4>
                        <p className='blog-pragraph'>
                        One of the most significant benefits of gamification in eLearning is that it transforms the learning process into a game-like experience. By incorporating game elements such as points, badges, levels, and leaderboards, learners are motivated to engage with the material in a way that feels more like play than traditional learning. This approach can make learning more enjoyable and encourage learners to spend more time on their studies.
                        </p>
      

                     
                        <h4 className="blog-heading mt-2">Fostering competition and collaboration:</h4>
                        <p className='blog-pragraph'>
                        Gamification introduces an element of competition that can motivate learners to strive for excellence. Leaderboards allow learners to see how they rank compared to their peers, fostering a healthy sense of competition. Additionally, collaborative games and activities encourage teamwork and peer learning, creating a supportive learning environment where students can learn from each other.
                        </p>
                        {/* <img className='sa mb-3' src="/assets/images/Blog/Lack of Personalization.jpg" alt="Image Description" /> */}
                        <h4 className="blog-heading mt-2">Providing immediate feedback:</h4>
                        <p className='blog-pragraph'>
                        One of the advantages of <a className="mailto-link" href="https://www.blitzlearning.in/blog/powering-corporate-training-gamified-learning-advantage" target="_blank">gamified eLearning</a>  is the instant  feedback provided to learners. Whether it's through quizzes, simulations, or interactive exercises, learners receive immediate feedback on their performance, allowing them to track their progress and identify areas for improvement in real-time. This immediate feedback helps learners stay motivated and engaged as they can see the direct results of their efforts.
                        </p>
                        <img className='sa mb-3' src="/assets/images/Blog/blog-img-18A1.jpg" alt="Image Description" />
                        <h4 className="blog-heading mt-2">Personalizing the learning experience:</h4>
                        <p className='blog-pragraph'>
                        Gamification allows for the customization of learning paths based on individual learner preferences and performance. By adapting the difficulty level of challenges or providing personalized recommendations, learners feel more invested in their learning journey. This personalized approach ensures that learners are challenged at the right level and remain engaged throughout the process.
                        </p>
                        {/* <img className='sa mb-3' src="/assets/images/Blog/Limited Interactivity and Feedback.jpg" alt="Image Description" /> */}
                        <h4 className="blog-heading mt-2">Increasing retention and recall:</h4>
                        <p className='blog-pragraph'>
                        Interactive gamification techniques such as storytelling, scenario-based learning, and immersive simulations can significantly improve information retention and recall. By presenting information in a memorable and engaging way, learners are more likely to retain what they've learned and apply it in real-world situations. This active engagement with the material leads to deeper learning and better long-term retention.
                        </p>
                        <img className='sa mb-3' src="/assets/images/Blog/blog-img-18A2.jpg" alt="Image Description" />

                        <h4 className="blog-heading mt-2">Promoting mastery and skill development:</h4>
                        <p className='blog-pragraph'>
                        Gamification encourages learners to master concepts and skills through repeated practice and reinforcement. By breaking down complex topics into smaller, more manageable chunks and providing opportunities for mastery through gameplay, learners can build confidence in their abilities and develop valuable skills. This focus on mastery motivates learners to continue progressing and advancing in their learning journey.
                        </p>
                        {/* <img className='sa mb-3' src="/assets/images/Blog/Neglecting emotional engagement.jpg" alt="Image Description" /> */}

                        <h4 className="blog-heading mt-2">Enhancing motivation and persistence:</h4>
                        <p className='blog-pragraph'>
                        Perhaps the most significant benefit of interactive in <a className="mailto-link" href="https://www.blitzlearning.in" target="_blank">eLearning</a> is its ability to increase learner motivation and persistence. By tapping into intrinsic motivators such as autonomy, mastery, and purpose, gamification keeps learners actively engaged and committed to their learning goals. The sense of achievement gained from completing challenges, earning badges, and leveling up provides a powerful incentive for learners to keep pushing forward, even when faced with challenges or setbacks.
                        </p>
                        <img className='sa mb-3' src="/assets/images/Blog/blog-img-18A3.jpg" alt="Image Description" />


                        <h2 className="blog-heading-h2">Conclusion:</h2>
                        <p className='blog-pragraph'>
                        Interactive gamification holds tremendous potential for boosting engagement in eLearning. By leveraging game elements and mechanics, educators can create immersive and engaging learning experiences that captivate learners' attention, foster collaboration and competition, provide immediate feedback, personalize the learning journey, improve retention and recall, promote mastery and skill development, and enhance motivation and persistence. As we continue to explore new ways to enhance online education, gamification stands out as a powerful tool for creating dynamic and effective learning environments that inspire learners to achieve their full potential.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="author-box">
                    <figure className="author-thumb">
                      <img src="/assets/images/blog-author/neha.jpg" alt="" />
                    </figure>
                    <h3>Neha Tyagi</h3>
                    <span className="designation">About author</span>
                    <p className='blog-pragraph'>
                    As a Digital Tech professional with significant experience, Neha Tyagi has mastered the art of teamwork. Throughout her career, she maintains a commitment to continuous learning. Currently, Neha is delving into innovative technologies aimed at transforming businesses.
                    </p>
                  </div>
                  <div className="comment-form-area">
                    <h3>Leave a comments</h3>
                    <div className="form-inner">
                    <form
      // action="blog-details"
      // method="post"
      id="contact-form"
      className="default-form"
      onSubmit={handleSubmit1}
    >
      <div className="row clearfix">
        <div className="col-lg-6 col-md-6 col-sm-12 form-group">
        <input type="hidden" name="subject" value="Blog Suggestion :boost-engagement-interactive-gamification-elearning" />
          <input
            type="text"
            name="name"
            placeholder="Your name"
            // value={formData.name}
            // onChange={handleInputChange}
            required
          />
        </div>
        <div className="col-lg-6 col-md-6 col-sm-12 form-group">
          <input
            type="email"
            name="email"
            placeholder="Your email"
            // value={formData.email}
            // onChange={handleInputChange}
            required
          />
        </div>
        <div className="col-lg-12 col-md-12 col-sm-12 form-group">
          <textarea
            name="message"
            placeholder="Type message"
            // value={formData.message}
            // onChange={handleInputChange}
          ></textarea>
        </div>
        <div className="col-lg-12 col-md-12 col-sm-12 form-group">
          <div className="message-btn">
            <button type="submit" className="theme-btn-one"  
            // disabled={isSubmitting}
            >
             Post <span style={{textTransform: 'lowercase'}}>a</span> <span style={{textTransform: 'lowercase'}}>C</span>ommnet
            </button>
          </div>
        </div>
      </div>
    </form>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-12 col-sm-12 sidebar-side">
                <div className="blog-sidebar ml_40">
                  {/* <div className="sidebar-widget search-widget">
                    <div className="search-form">
                      <form action="blog-2l" method="post">
                        <div className="form-group">
                          <input
                            type="search"
                            name="search-field"
                            placeholder="Search..."
                            required
                          />
                          <button type="submit">
                            <i className="icon-4"></i>
                          </button>
                        </div>
                      </form>
                    </div>
                  </div> */}
                  {/* <div className="sidebar-widget category-widget">
                    <div className="widget-title">
                      <h3>Categories</h3>
                    </div>
                    <div className="widget-content">
                      <ul className="category-list clearfix">
                        <li>
                          <Link href="/blog">Business</Link>
                        </li>
                        <li>
                          <Link href="/blog">Consulting</Link>
                        </li>
                        <li>
                          <Link href="/blog">Financial Plan</Link>
                        </li>
                        <li>
                          <Link href="/blog">Innovative</Link>
                        </li>
                        <li>
                          <Link href="/blog">Nursing</Link>
                        </li>
                        <li>
                          <Link href="/blog">Management</Link>
                        </li>
                      </ul>
                    </div>
                  </div> */}
                <div className="sidebar-widget post-widget">
                    <div className="widget-title">
                      <h3>Recent articles</h3>
                    </div>
                    <div className="post-inner">
                      <div className="post">
                        <figure className="post-thumb">
                          <Link href="/blog">
                            <img src="/assets/images/Blog/blogimage.jpg" alt="" />
                          </Link>
                        </figure>
                        <h5>
                          <Link href="/blog">
                          Where is eLearning headed in 2024 and beyond?
                          </Link>
                        </h5>
                        <span className="post-date">Apr 17, 2023</span>
                      </div>
                      <div className="post">
                        <figure className="post-thumb">
                          <Link href="/blog">
                            <img src="/assets/images/Blog/blogimage2.jpg" alt="" />
                          </Link>
                        </figure>
                        <h5>
                          <Link href="/blog">
                          Efficient eLearning Development: Accelerating Your Path to Success
                          </Link>
                        </h5>
                        <span className="post-date">Aug 30, 2023</span>
                      </div>
                      <div className="post">
                        <figure className="post-thumb">
                          <Link href="/blog">
                            <img src="/assets/images/Blog/blogimage3.jpg" alt="" />
                          </Link>
                        </figure>
                        <h5>
                          <Link href="/blog">
                          Unlock your potential through eLearning for Logistics and Supply Chain Management
                          </Link>
                        </h5>
                        <span className="post-date">Oct 04, 2023</span>
                      </div>
                    </div>
                  </div>
                  {/* <div className="sidebar-widget tags-widget">
                    <div className="widget-title">
                      <h3>Popular Tags</h3>
                    </div>
                    <div className="widget-content">
                      <ul className="tags-list clearfix">
                        <li>
                          <Link href="/blog">Agency</Link>
                        </li>
                        <li>
                          <Link href="/blog">Business</Link>
                        </li>
                        <li>
                          <Link href="/blog">Consult</Link>
                        </li>
                        <li>
                          <Link href="/blog">Corporate</Link>
                        </li>
                        <li>
                          <Link href="/blog">Marketing</Link>
                        </li>
                        <li>
                          <Link href="/blog">Industry</Link>
                        </li>
                        <li>
                          <Link href="/blog">Idea</Link>
                        </li>
                        <li>
                          <Link href="/blog">Data</Link>
                        </li>
                      </ul>
                    </div>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* sidebar-page-container end */}
      </Layout>
    </>
  );
}
