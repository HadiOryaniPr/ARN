import React, { Component } from "react";
import videoSrc from "../assets/images/truck3.mp4";
import Flag from '../../public/logo amin rahnavard0.svg';

const flag = Flag

export default class MainContent extends Component {
  render() {
    return (
      <main className="relative  h-screen w-screen overflow-hidden">
        {/* Video Background - now untouchable */}
        <video
          autoPlay
          muted
          loop
          className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
          src={videoSrc}
        />

        {/* Lighter Transparent Overlay */}
        <div className=" absolute top-0 left-0 w-full h-full bg-black opacity-50"></div>

        {/* Centered Text */}
        <div className="absolute top-0 left-0 w-full h-full place-self-center text-center flex place-content-center flex-col items-center justify-center">
          <h1 className="p-10  flex flex-row-reverse text-8xl font-bold ">
            <span className="md:mr-5 text-green-500 text-[15rem] font-extrabold">A</span>
            <span className="  text-[15rem] text-white font-extrabold">R</span>
            <img width={250} src={flag} alt="aminrahnavardnik" />
            <span className="  text-[15rem] text-red-600 font-extrabold">N</span>
          </h1>
          <h1 className="font-bold text-white tracking-widest mt-5 md:text-4xl mt-3 text-3xl">
            Amin Rahnavard Nik
          </h1>
          <span className="text-white text-2xl font-semibold mt-2">smart transportation</span>
          <span className="text-3xl mt-1 text-[#ffd700] font-bold">
           بزرگ مقیاس هوشمند
          </span>
        </div>
        
      </main>
    );
  }
}
