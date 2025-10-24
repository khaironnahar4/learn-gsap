"use client";
import Image from "next/image";
import Link from "next/link";
import heroImage from "../../../public/intro-to-gsap/beautiful-house-with-nature-elements.jpg";
import { useEffect, useRef } from "react";
import LocomotiveProvider from "@/hook/LocomotiveProvider";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import SingleBox from "@/components/SingleBox";
import { ScrollSmoother } from "gsap/all";

const IntroToGsap = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const singleBoxRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    LocomotiveProvider();
  }, []);
  gsap.registerPlugin(ScrollSmoother)

  useGSAP(() => {
    // let smoother = ScrollSmoother.create({
    //   smooth: 2,
    //   effects: true
    // })
    // gsap animation here
    const t1 = gsap.timeline();
    t1.to(".hero-title", {
      scale: 1,
      opacity: 1,
      translateY: 0,
      duration: 1,
      ease: "power1.out",
    });

    t1.to(".hero-subtitle", {
      scale: 1,
      opacity: 1,
      translateY: 0,
      duration: 1,
    });

    t1.to(".button", {
      opacity: 1,
      duration: 0.5,
      stagger: 0.2,
    });

    // single box animation
    gsap.to(singleBoxRef.current, {
      // scrollTrigger: {
      //   trigger: singleBoxRef.current,
      //   start: "top center",
      //   end: "bottom top",
      //   scrub: true,
      //   // markers: true,

      // },
      transformOrigin: "left top",
      xPercent: 90,
      y: 450,
      duration: 2,
      // scale: 0.5,
      rotation: "160",
      ease: "power2.inout"
    })
  });

  return (
    <section className="max-w-[1440px] mx-auto overflow-hidden scroll-smooth">
      {/* hero section */}
      <div
        ref={heroRef}
        className="relative flex items-center justify-center min-h-screen overflow-hidden bg-gray-900"
      >
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none">
          <Image
            src={heroImage}
            alt="GSAP Hero"
            className="w-full h-auto"
            //   width={1440}
            //   height={960}
          />
        </div>

        {/* Overlay */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-16">
          <h1 className="hero-title text-5xl scale-50 opacity-0 translate-y-[50px] md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            Welcome to GSAP Animations
          </h1>
          <p className="hero-subtitle scale-50 opacity-0 translate-y-[50px] text-lg md:text-2xl text-gray-200 mb-8 max-w-2xl">
            Discover the power of GreenSock Animation Platform (GSAP) for
            creating stunning, high-performance animations for the web. Learn,
            experiment, and bring your ideas to life!
          </p>
          <div className="flex gap-6">
            <Link href="/contact">
              <button className="button opacity-0 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg shadow transition cursor-pointer">
                Contact Us
              </button>
            </Link>
            <Link href="/about">
              <button className="button opacity-0 px-6 py-3 bg-white hover:bg-gray-200 text-gray-900 font-semibold rounded-lg shadow transition cursor-pointer">
                About Us
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* signle box section */}
      <div className="h-screen bg-blue-300 relative">
        <div className="" ref={singleBoxRef}>
          <SingleBox />
        </div>
      </div>
      <div className="h-screen bg-red-800"></div>
    </section>
  );
};

export default IntroToGsap;
