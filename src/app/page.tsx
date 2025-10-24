"use client";

// import Box from '@/components/box';
import LocomotiveProvider from '@/hook/LocomotiveProvider';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

export default function Home() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    LocomotiveProvider();
  }, [])

  useGSAP(() => {
    // gsap animation here
    // const boxes = gsap.utils.toArray(".box")
    // const t1 =  gsap.timeline({
    //   scrollTrigger: {
    //     trigger: container.current,
    //     start: "10vw top",
    //     end: "bottom top",
    //     // top: "10vw",
    //     scrub: true,
    //     markers: true,
    //     pin: true,
    //   },
    // })

    // t1.to(boxes, {
    //   x: "-=200",
    //   stagger: 0.3,
    //   duration: 1,
    // })
    // t1.to(boxes, {
    //   y: -200,
    //   stagger: 0.3,
    //   duration: 1,
    // })

    // boxes.map((box, i) => {
    //   if(i > 0){
    //     // let bottomBox = box;
    //     t1.to(box, {
    //       x: "-=200",
    //       duration:0.3,
    //     })
    //   }
    //   t1.to(box, {
    //     y: "-=200",
    //     duration: 0.3
    //   })
    // })

    // gsap.to(boxes, {
    //   x: -200,
    //   // left: "20vw",
    //   stagger: 0.3,
    //   duration: 1,
    //   scrollTrigger: {
    //     trigger: container.current,
    //     start: "10vw top",
    //     end: "center top",
    //     // top: "10vw",
    //     scrub: true,
    //     markers: true,
    //     pin: true,
        
    //   },
    // })
    
  })

  return (
    <div className="max-w-[1440px] mx-auto">
      {/* <div ref={container} className="h-screen bg-amber-500 text-center relative">
        <h1  className='text-7xl'>Section 3</h1>
        
        <div className='mt-10 flex justify-between gap-10 w-1/2 absolute right-0 bottom-16'>
        <div className='box border-4 bg-fuchsia-500 w-[8vw] h-[8vw]'>Box 22</div>
        <div className='box border-4 bg-fuchsia-300 w-[8vw] h-[8vw]'>Box 17</div>
        <div className='box border-4 bg-fuchsia-900 w-[8vw] h-[8vw]'>Box 33</div>
    </div>
      </div>
      <div className="h-screen bg-green-400 text-center">
        <h1  className='text-7xl'>Section 2</h1>
      </div>
      <div className="h-screen bg-cyan-400 text-center">
        <h1  className='text-7xl'>Section 3</h1>
      </div> */}

      <div className='flex flex-col gap-5 p-5'>
        <Link href="/projects">Projects</Link>
        <Link href="/intro-to-gsap">Intro to gsap</Link>

      </div>
    </div>
  );
}
