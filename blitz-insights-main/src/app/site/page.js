"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../components/layout/Layout";
import Link from "next/link";
import { useRouter } from "next/navigation";
import "../config.js";
import "../site.css";
import Features from "../components/sections/home1/Features";
import Services from "../components/sections/home1/Services";
import Pro from "../components/sections/home1/Pro";
import Funfacts from "../components/sections/home1/Funfacts";
import WhyChooseUs from "../components/sections/home1/WhyChooseUs";
import WhychooseusTwo from "../components/sections/home1/WhychooseusTwo";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import RootLayout from "../RootLayout";

export default function Contact() {
  const [isMobile, setIsMobile] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const isWindowDefined = typeof window !== "undefined";
    if (isWindowDefined) {
      setIsMobile(window.innerWidth <= 767);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  async function handleSubmit(event) {
    event.preventDefault();

    // // Validate phone number
    // const phoneInput = document.querySelector('input[name="phone"]');
    // console.log(phoneInput)
    // const phoneNumber = phoneInput.value.replace(/\D/g, ""); // Remove non-numeric characters
    // console.log(phoneNumber.length)
    // if (phoneNumber.length !== 10) {
    //   alert("Please enter a 10-digit phone number.");
    //   return;
    // }

    const formData = new FormData(event.target);
    formData.append("access_key", "269beb43-f721-44ff-bc00-116870a97860");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: json,
      });

      const result = await response.json();

      if (result.success) {
        console.log(result);
        alert("Data Successfully Submitted");
        document.getElementById("contact-form").reset();
        // Handle success, e.g., show a success message
      } else {
        // Handle failure, e.g., show an error message
        console.error("Form submission failed:", result.message);
      }
    } catch (error) {
      console.error("Error posting data:", error);
    }
  }

  return (
    <>
      <RootLayout
        title="Custom e-Learning Services Company - Blitz Learning Technologies"
        description="Transform your team with Blitz Learning service- your go-to custom e-learning solutions company. Elevate skills and efficiency with tailored courses."
      >
        {/* Content of the page */}
      </RootLayout>
      <Layout headerStyle={2} footerStyle={1}>
        <section className="sec">
          <div class="section-header">
            <div class="container">
              <h2>
                Blitz<sapn className="learnin"> Learning</sapn> Technologies
              </h2>
            </div>
          </div>

          <div class="container">
            <div class="row">
              <div class="contact-info">
                <div class="contact-info-item">
                  <div class="contact-info-content">
                    <h4>
                      Seeking the Best Global eLearning Solutions? Look No
                      Further!
                    </h4>
                    <p>
                      Blitz Learning stands out as the premier global provider
                      of eLearning solutions, offering top-notch consulting and
                      training development services tailored to industries
                      navigating eLearning and development obstacles and
                      transformations.
                    </p>
                  </div>
                </div>
              </div>

              <div class="contact-form">
  <form action="" id="contact-form">
    <h2>Send Message</h2>
    <div class="input-box">
      <input type="text" name="name" className="input-text" required />
      <span>Full Name</span>
    </div>

    <div class="input-box">
      <input type="email" name="email" className="input-text" required />
      <span>Email</span>
    </div>

    <div class="input-box">
      <PhoneInput
        country={"in"}
        value={formData.phone}
        onChange={(phone) =>
          setFormData((prevData) => ({
            ...prevData,
            phone: phone,
          }))
        }
        inputStyle={{ width: "100%", height: "45px", outline:'none' }}
        inputProps={{
          name: "phone",
          required: true,
          autoFocus: false,
        }}
      />
    </div>

    <div class="input-box">
      <input type="text" name="subject" className="input-text" required />
      <span>Subject</span>
    </div>

    <div class="input-box">
      <input type="text" name="message" className="input-text" required />
      <span>Type Message</span>
    </div>

    <div class="input-box">
      <input type="submit" value="Send" name="" />
    </div>
  </form>
</div>


            
            </div>
          </div>
        </section>

        <br />
      </Layout>
    </>
  );
}
