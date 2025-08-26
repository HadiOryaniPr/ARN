import React, { Component } from "react";
import videoSrc from "../assets/video/truck1.mp4";
import Flag from '../../public/logo amin rahnavard0.svg';

export default class MainContent extends Component {
  state = {
    text: "",
    isDeleting: false,
    loopNum: 0
  };

  fullText = "بزرگ مقیاس هوشمند";
  typingSpeed = 150; // typing speed in ms

  componentDidMount() {
    this.handleTyping();
  }

  handleTyping = () => {
    const { text, isDeleting, loopNum } = this.state;

    const currentIndex = loopNum % 1; // only one text for now
    const fullText = this.fullText;

    this.setState({
      text: isDeleting
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1)
    });

    let speed = this.typingSpeed;

    if (!isDeleting && text === fullText) {
      // Pause before deleting
      speed = 1000;
      this.setState({ isDeleting: true });
    } else if (isDeleting && text === "") {
      // Pause before typing again
      speed = 500;
      this.setState({ isDeleting: false, loopNum: loopNum + 1 });
    }

    setTimeout(this.handleTyping, speed);
  };

  render() {
    return (
      <main className="relative h-screen w-screen overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
          src={videoSrc}
        />

        {/* Overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>

        {/* Centered Content */}
        <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center text-center px-4">
          {/* Animated Logo Text */}
          <h1 className="p-4 flex flex-row-reverse flex-wrap justify-center items-center font-bold leading-none animate-bounce-slow">
            <span className="text-green-500 font-extrabold text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] xl:text-[12rem] animate-pulse">A</span>
            <span className="text-white font-extrabold text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] xl:text-[12rem] animate-pulse delay-100">R</span>
            <img
              className="mx-2 w-20 sm:w-28 md:w-36 lg:w-48 xl:w-64 animate-pulse delay-150"
              src={Flag}
              alt="aminrahnavardnik"
            />
            <span className="text-red-600 font-extrabold text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] xl:text-[12rem] animate-pulse delay-200">N</span>
          </h1>

          {/* Subtitle */}
          <h1 className="font-bold text-white tracking-widest mt-3 text-lg sm:text-2xl md:text-3xl lg:text-4xl animate-fadeIn">
            Amin Rahnavard Nik
          </h1>

          <span className="text-white font-semibold mt-3 text-base sm:text-lg md:text-xl lg:text-2xl animate-fadeIn delay-100">
            Smart Transportation
          </span>

          {/* Typing Persian Text */}
          <span className="mt-5 text-[#ffd700] font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl h-10">
            {this.state.text}
            <span className="animate-blink">|</span>
          </span>
        </div>

        {/* TailwindCSS Custom Animations */}
        <style jsx>{`
          @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes blink {
            0%, 50%, 100% { opacity: 1; }
            25%, 75% { opacity: 0; }
          }

          .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }
          .animate-pulse { animation: bounce-slow 3s ease-in-out infinite; }
          .animate-fadeIn { animation: fadeIn 1s ease forwards; }
          .animate-blink { animation: blink 1s infinite; }
          .delay-100 { animation-delay: 0.1s; }
          .delay-150 { animation-delay: 0.15s; }
          .delay-200 { animation-delay: 0.2s; }
        `}</style>
      </main>
    );
  }
}
