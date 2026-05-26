
import './App.css'
import Header from './components/Header'
import UserList from './components/UserList'
import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";



// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

import "./style.css";

// import required modules
import { Pagination } from "swiper/modules";
import s6 from "./assets/s6.png";
import s7 from "./assets/s7.png";
import Footer from './components/Footer';

function App() {
  const testimonials = [
    {
      title: "NEXGEN TURNED OUR BUSINESS AROUND!",
      desc: "Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months. Highly recommended!",
      name: "Sarah Thompson",
      job: "CEO Of BlueBloom",
      img: s6,
    },
    {
      title: "NEXGEN TURNED OUR BUSINESS AROUND!",
      desc: "Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months. Highly recommended!",
      name: "Wade Warren",
      job: "Art Director",
      img: s6,
    },
    {
      title: "WORKING WITH NEXGEN WAS A PLEASURE.",
      desc: "Their web design team created a stunning website that perfectly captured our brand's essence. The feedback from our customers has been overwhelmingly positive.",
      name: "Lisa Williams",
      job: "CEO Of HealthTech",
      img: s6,
    },
    {
      title: "NEXGEN'S WEB DESIGN TEAM BROUGHT OUR VISION TO LIFE.",
      desc: "Their responsive design ensures our website looks stunning on all devices, contributing to increased user engagement.",
      name: "Jennifer Lee",
      job: "COO Of Foodie Haven",
      img: s6,
    },
  ];
 
  return (
    <>
    <Header />
    <UserList />
          <div className="bg-[#0f0f0f] text-white p-6 rounded-3xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">TESTIMONIALS</h2>

          <button className="w-[200px]">
            <img src={s7} alt="" />
          </button>
        </div>

        <div className="in-h-screen p-10">
          <Swiper
            slidesPerView={3}
            spaceBetween={30}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1200: {
                slidesPerView: 3,
              },
            }}
            modules={[Pagination]}
            className="mySwiper"
          >
            {testimonials.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="bg-[#1a1a1a] border border-gray-800 rounded-2xl p-10 h-[100px] text-white h-[300px] flex flex-col justify-between">
                  <div>
                    <h2 className="text-lg font-bold mb-4">{item.title}</h2>

                    <p className="text-gray-400 text-sm leading-6">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-5">
                    <img src={item.img} alt="" />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      <section className="bg-[#0F0F0F] text-white min-h-screen p-6 mt-10">
        <div className="max-w-7xl mx-auto bg-[#111] rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold uppercase">
              Frequently Asked Questions
            </h1>

            <button className="border border-gray-700 px-5 py-2 rounded-full text-sm hover:bg-white hover:text-black duration-300">
              View All ↗
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="space-y-4">
              <div className="bg-[#151515] rounded-xl p-5">
                <div className="flex justify-between items-center">
                  <h2 className="text-sm md:text-base">
                    How long does it take to complete a web development project?
                  </h2>

                  <button className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center">
                    -
                  </button>
                </div>

                <p className="text-gray-400 text-sm mt-4 leading-6">
                  The timeline varies depending on the project complexity and
                  requirements. Our team strives to deliver projects on time
                  while maintaining the highest quality standards.
                </p>
              </div>

              {[
                "Can you handle large-scale mobile app development projects?",
                "Can you integrate third-party APIs into our mobile app?",
                "How do you ensure cross-platform compatibility for mobile apps?",
                "What is your approach to user experience (UX) design?",
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-[#151515] rounded-xl p-5 flex justify-between items-center"
                >
                  <h2 className="text-sm md:text-base">{item}</h2>

                  <button className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center">
                    +
                  </button>
                </div>
              ))}
            </div>

            {/* RIGHT */}
            <div className="bg-[#151515] rounded-xl p-6">
              <h2 className="uppercase text-lg font-semibold mb-6">
                Ask Your Question
              </h2>

              <form className="space-y-5">
                <div>
                  <label className="text-sm text-gray-300 block mb-2">
                    Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full bg-black border border-gray-800 rounded-lg p-3 outline-none"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-300 block mb-2">
                    Email
                  </label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full bg-black border border-gray-800 rounded-lg p-3 outline-none"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-300 block mb-2">
                    Your Question
                  </label>

                  <textarea
                    rows="5"
                    placeholder="Enter Your Question Here..."
                    className="w-full bg-black border border-gray-800 rounded-lg p-3 outline-none resize-none"
                  ></textarea>
                </div>

                <button className="w-full bg-[#d9896d] hover:bg-[#c9785b] duration-300 py-3 rounded-lg uppercase text-sm font-semibold">
                  Send Your Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}

export default App
