'use client'
import React, { useEffect } from 'react';
import Link from "next/link";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import '../../../main.css';
import '../../../banner.css';
// import '../../../banner.js';

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 1,
    spaceBetween: 0,
    autoplay: {
        delay: 7000,
        disableOnInteraction: false,
    },
    loop: true,
    navigation: {
        nextEl: '.h1n',
        prevEl: '.h1p',
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
};

export default function Banner() {
    useEffect(() => {
        // const sliderContainer = document.querySelector('.slider-container');
        // const slideRight = document.querySelector('.right-slide');
        // const slideLeft = document.querySelector('.left-slide');
        // const upButton = document.querySelector('.up-button');
        // const downButton = document.querySelector('.down-button');
        // const slideLength = slideRight.querySelectorAll('div').length;

        // let activeSlideIndex = 0;

        // slideLeft.style.top = `-${(slideLength - 1) * 100}vh`;

        // const changeSlide = (direction) => {
        //     const sliderHeight = sliderContainer.clientHeight;
        //     if (direction === 'up') {
        //         activeSlideIndex++;
        //         if (activeSlideIndex > slideLength - 1) {
        //             activeSlideIndex = 0;
        //         }
        //     } else if (direction === 'down') {
        //         activeSlideIndex--;
        //         if (activeSlideIndex < 0) {
        //             activeSlideIndex = slideLength - 1;
        //         }
        //     }

        //     slideRight.style.transform = `translateY(-${activeSlideIndex * sliderHeight}px)`;
        //     slideLeft.style.transform = `translateY(${activeSlideIndex * sliderHeight}px)`;
        // };

        // upButton.addEventListener('click', () => changeSlide('up'));
        // downButton.addEventListener('click', () => changeSlide('down'));

        // return () => {
        //     upButton.removeEventListener('click', () => changeSlide('up'));
        //     downButton.removeEventListener('click', () => changeSlide('down'));
        // };
    }, []);

    return (
        <>
          
           
         
            <div className="slider-container ">
                {/* <div className="left-slide">
                    <div style={{ backgroundColor: '#FD3555' }}>
                        <h1>Nature flower</h1>
                        <p>all in pink</p>
                    </div>
                    <div style={{ backgroundColor: '#2A86BA' }}>
                        <h1>Blue Sky</h1>
                        <p>with it's ocean</p>
                    </div>
                    <div style={{ backgroundColor: '#252E33' }}>
                        <h1>Lonely castle</h1>
                        <p>in the wilderness</p>
                    </div>
                    <div style={{ backgroundColor: '#FFB866' }}>
                        <h1>Flying eagle</h1>
                        <p>in the sunset</p>
                    </div>
                </div>
                <div className="right-slide">
                    <div style={{ backgroundImage: "url('https://images.unsplash.com/photo-1550133730-695473e544be?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80')" }}></div>
                    <div style={{ backgroundImage: "url('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1368&q=80')" }}></div>
                    <div style={{ backgroundImage: "url('https://images.unsplash.com/photo-1443397646383-16272048780e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1374&q=80')" }}></div>
                    <div style={{ backgroundImage: "url('https://images.unsplash.com/photo-1630174773572-39a65e667f33?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80')" }}></div>
                </div>
                <div className="action-buttons">
                    <button className="down-button">
                        <i className="fas fa-arrow-down"></i>
                    </button>
                    <button className="up-button">
                        <i className="fas fa-arrow-up"></i>
                    </button>
                </div> */}
            </div>

<div className="card-main  ">
      <div className="row clearfix ">
        <div className="col-md-6 col-lg-6 card-info-section p_relative pt-4 order-1 order-md-1">
          <div className="row p_relative ">
            <h1 className="card-header text-center text-md-start">
            Discovery to <span style={{ color: 'black' }}>Growth</span> to Scale
            </h1>
            <p className="card-info text-center text-md-start">
            We’ve built out a unique process that gives companies a roadmap to go from “Discovery to Growth to Scale”. 
            Our unique and proprietary “H-shaped BI insights generation engine©” allows us to offer the next step in insight-led decision-making Process.
            </p>
          </div>
           <div className=" mt_20">
              <Link href="/about-us" className="theme-btn-one">
                About us{""}
              </Link>
              <Link href="/service" className="theme-btn-one">
                Our Services{""}
              </Link>
              
            </div>
        </div>
        <div className="col-md-6 col-lg-6 order-2 order-md-2" >
          <img
            className="header-img"
            src="https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"  
            alt="Header Image"  
          />
          
        </div>
      </div>
    </div> 
        </>
    );
}
