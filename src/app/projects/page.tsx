"use client";
import LocomotiveProvider from "@/hook/LocomotiveProvider";
import React, { useEffect, useRef } from "react";
import "./projects.css";
import { DM_Sans, DM_Mono } from "next/font/google";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const dm_sans = DM_Sans({
  subsets: ["latin"],
});

const dm_mono = DM_Mono({
  subsets: ["latin"],
  weight: ["500"],
});

const Projects = () => {
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    LocomotiveProvider();
  }, []);

  gsap.registerPlugin(useGSAP, ScrollTrigger);

  const smoothStep = (p: number) => p * p * (3 - 2 * p);

  useGSAP(() => {
    // gsap animation here
    ScrollTrigger.create({
      trigger: ".hero",
      start: "top top",
      end: "75% top",
      // markers: true,
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        const heroCardContainerOpacity = gsap.utils.interpolate(
          1,
          0.5,
          smoothStep(progress)
        );

        gsap.set(".hero-cards", {
          opacity: heroCardContainerOpacity,
        });

        ["#hero-card-1", "#hero-card-2", "#hero-card-3"].forEach(
          (card, index) => {
            const delay = index * 0.9;
            const cardProgress = gsap.utils.clamp(
              0,
              1,
              (progress - delay * 0.1) / (1 - delay * 0.1)
            );

            const y = gsap.utils.interpolate(
              "0%",
              "250%",
              smoothStep(cardProgress)
            );

            const scale = gsap.utils.interpolate(
              1,
              0.75,
              smoothStep(cardProgress)
            );

            let x = "0%";
            let rotation = 0;

            if (index === 0) {
              x = gsap.utils.interpolate("0%", "90%", smoothStep(cardProgress));
              rotation = gsap.utils.interpolate(
                0,
                -15,
                smoothStep(cardProgress)
              );
            } else if (index === 2) {
              x = gsap.utils.interpolate(
                "0%",
                "-90%",
                smoothStep(cardProgress)
              );
              rotation = gsap.utils.interpolate(
                0,
                15,
                smoothStep(cardProgress)
              );
            }

            gsap.set(card, {
              y: y,
              x: x,
              rotate: rotation,
              scale: scale,
            });
          }
        );
      },
    });

    ScrollTrigger.create({
      trigger: ".services",
      start: "top top",
      end: `+=${window.innerHeight * 4}px`,
      // markers: true,
      pin: ".services",
      pinSpacing: true,
    });

    ScrollTrigger.create({
      trigger: ".services",
      start: "top top",
      end: `+=${window.innerHeight * 4}px`,
      onLeave: () => {
        const servicesSection = servicesRef.current;
        const servicesRect = servicesSection?.getBoundingClientRect();
        const servicesTop = window.pageYOffset + servicesRect?.top;

        gsap.set(".cards", {
          position: "absolute",
          top: servicesTop,
          left: 0,
          width: "100vw",
          height: "100vh",
        });
      },
      onEnterBack: () => {
        gsap.set(".cards", {
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
        });
      },
    });

    ScrollTrigger.create({
      trigger: ".services",
      start: "top bottom",
      end: `+=${window.innerHeight * 4}px`,
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        const headerProgress = gsap.utils.clamp(0, 1, progress / 0.9);
        const headerY = gsap.utils.interpolate(
          "400%",
          "0%",
          smoothStep(headerProgress)
        );

        gsap.set(".services-header", {
          y: headerY,
        });

        ["#card-1", "#card-2", "#card-3"].forEach((cardId, index) => {
          const delay = index * 0.5;
          const cardProgress = gsap.utils.clamp(
            0,
            1,
            (progress - delay * 0.1) / (0.9 - delay * 0.1)
          );

          const innerCard = document.querySelector(
            `${cardId} .flip-card-inner`
          );

          let y;

          if (cardProgress < 0.4) {
            const normalizedProgress = cardProgress / 0.4;
            y = gsap.utils.interpolate(
              "-100%",
              "50%",
              smoothStep(normalizedProgress)
            );
          } else if (cardProgress < 0.6) {
            const normalizedProgress = (cardProgress - 0.4) / 0.2;
            y = gsap.utils.interpolate(
              "50%",
              "0%",
              smoothStep(normalizedProgress)
            );
          } else {
            y = "0%";
          }

          let scale;
          if (cardProgress < 0.4) {
            const normalizedProgress = cardProgress / 0.4;
            scale = gsap.utils.interpolate(
              0.25,
              0.75,
              smoothStep(normalizedProgress)
            );
          }else if (cardProgress < 0.6) {
            const normalizedProgress = (cardProgress - 0.4) / 0.2;
            scale = gsap.utils.interpolate(
              0.75,
              1,
              smoothStep(normalizedProgress)
            );
          }else {
            scale = 1;
          }

          let opacity;
          if (cardProgress <  0.2) {
            const normalizedProgress = cardProgress / 0.2;
            opacity = smoothStep(normalizedProgress);
          }else {
            opacity = 1;
          }

          let x, rotate, rotationY;
          if (cardProgress < 0.6) {
            x = index === 0 ? "100%" : index === 1 ? "0%" : "-100%";
            rotate  = index === 0 ? -5 : index === 1 ? 0 : 5;
            rotationY = 0; 
          }else if (cardProgress < 1) {
            const normalizedProgress = (cardProgress - 0.6) / 0.4 ; 
            x = gsap.utils.interpolate(
              index === 0 ? "100%" : index === 1 ? "0%" : "-100%",
              "0%",
              smoothStep(normalizedProgress)
            );

            rotate = gsap.utils.interpolate(
              index === 0 ? -5 : index === 1 ? 0 : 5,
              0,
              smoothStep(normalizedProgress)
            )

            rotationY = smoothStep(normalizedProgress) * 180 ;
          }else {
            x = "0%";
            rotate = 0;
            rotationY = 180;
          }

          gsap.set(cardId, {
            opacity: opacity,
            y: y,
            x: x,
            rotate: rotate,
            scale: scale
          })

          gsap.set(innerCard, {
            rotationY: rotationY
          })

        });
      },
    });
  });

  return (
    <div className={`${dm_sans.className}`}>
      {/* navbar */}
      <nav className="flex justify-between align-center fixed w-full p-4 z-10">
        <div className="font-bold px-2">Logo.</div>
        <div className="border-2 font-bold p-2 rounded-md">Menu</div>
      </nav>

      {/* hero section */}
      <section className="hero relative w-full h-screen overflow-hidden p-[2rem] bg-[var(--light)]">
        <div className="hero-cards">
          {/* card 1 */}
          <div className="card" id="hero-card-1">
            <div className={`${dm_mono.className} card-title`}>
              <span>Plan</span>
              <span>01</span>
            </div>
            <div className={`${dm_mono.className} card-title`}>
              <span>01</span>
              <span>Plan</span>
            </div>
          </div>
          {/* card 2 */}
          <div className="card" id="hero-card-2">
            <div className={`${dm_mono.className} card-title`}>
              <span>Design</span>
              <span>02</span>
            </div>
            <div className={`${dm_mono.className} card-title`}>
              <span>02</span>
              <span>Design</span>
            </div>
          </div>
          {/* card 3 */}
          <div className="card" id="hero-card-3">
            <div className={`${dm_mono.className} card-title`}>
              <span>Develop</span>
              <span>03</span>
            </div>
            <div className={`${dm_mono.className} card-title`}>
              <span>03</span>
              <span>Develop</span>
            </div>
          </div>
        </div>
      </section>

      {/* about us */}
      <section className="about relative w-full h-screen overflow-hidden p-[2rem] flex justify-center items-center bg-black text-white">
        <h1 className="text-[2rem] font-[500]">
          Keep scrolling, it will get interesting!!
        </h1>
      </section>

      {/* services */}
      <section
        ref={servicesRef}
        className="services relative w-full h-screen overflow-hidden p-[2rem]"
      >
        <div className="services-header">
          <h1 className="text-[2rem] font-[500] text-center">
            Stuffs I build so you don&apos;t have to.
          </h1>
        </div>
      </section>

      <section className="cards relative w-full h-screen overflow-hidden p-[2rem]">
        <div className="cards-container">
          {/* card 1 */}
          <div className="card" id="card-1">
            <div className="card-wraper">
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <div className="card">
                    <div className={`${dm_mono.className} card-title`}>
                      <span>Plan</span>
                      <span>01</span>
                    </div>
                    <div className={`${dm_mono.className} card-title`}>
                      <span>01</span>
                      <span>Plan</span>
                    </div>
                  </div>
                </div>
                <div className="flip-card-back">
                  <div className="card">
                    <div className={`${dm_mono.className} card-title`}>
                      <span>Plan</span>
                      <span>01</span>
                    </div>
                    <div className="card-copy">
                      <p>Discovery</p>
                      <p>Audit</p>
                      <p>Personas</p>
                      <p>strategy</p>
                      <p>User Flow</p>
                      <p>Site Map</p>
                    </div>
                    <div className={`${dm_mono.className} card-title`}>
                      <span>01</span>
                      <span>Plan</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* card 2 */}
          <div className="card" id="card-2">
            <div className="card-wraper">
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <div className="card">
                    <div className={`${dm_mono.className} card-title`}>
                      <span>Design</span>
                      <span>02</span>
                    </div>
                    <div className={`${dm_mono.className} card-title`}>
                      <span>02</span>
                      <span>Design</span>
                    </div>
                  </div>
                </div>
                <div className="flip-card-back">
                  <div className="card">
                    <div className={`${dm_mono.className} card-title`}>
                      <span>Design</span>
                      <span>02</span>
                    </div>
                    <div className="card-copy">
                      <p>Wireframe</p>
                      <p>UI Kit</p>
                      <p>Prototypes</p>
                      <p>Visual Style</p>
                      <p>Interaction</p>
                      <p>Design QA</p>
                    </div>
                    <div className={`${dm_mono.className} card-title`}>
                      <span>02</span>
                      <span>Design</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* card 3 */}
          <div className="card" id="card-3">
            <div className="card-wraper">
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <div className="card">
                    <div className={`${dm_mono.className} card-title`}>
                      <span>Develop</span>
                      <span>03</span>
                    </div>
                    <div className={`${dm_mono.className} card-title`}>
                      <span>03</span>
                      <span>Develop</span>
                    </div>
                  </div>
                </div>
                <div className="flip-card-back">
                  <div className="card">
                    <div className={`${dm_mono.className} card-title`}>
                      <span>Develop</span>
                      <span>03</span>
                    </div>
                    <div className="card-copy">
                      <p>MERN Stack</p>
                      <p>CMS Build</p>
                      <p>Gsap Motion</p>
                      <p>Responsive</p>
                      <p>Optimized</p>
                      <p>Deploying</p>
                    </div>
                    <div className={`${dm_mono.className} card-title`}>
                      <span>03</span>
                      <span>Develop</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* footer */}
      <section className="outro relative w-full h-screen overflow-hidden p-[2rem] flex justify-center items-center bg-black text-white">
        <h1 className="text-[2rem] font-[500]">
          Thank you for visiting our projects
        </h1>
      </section>
    </div>
  );
};

export default Projects;
