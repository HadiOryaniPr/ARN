import React from 'react';
import BullhornIcon from '../assets/images/icons/bullhorn.svg';
import MobileBIcon from '../assets/images/icons/mobile-ba.svg';
import TransportIcon from '../assets/images/icons/transportMix.svg';
import HeadPhoneIcon from '../assets/images/icons/headphone.svg';
import BGL from '../assets/images/truck-b.png';

const CareerSection = () => {
  return (
    <div
      className="relative min-h-screen w-full bg-cover bg-center"
      style={{ backgroundImage: `url(${BGL})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <main className="relative z-10 flex flex-col gap-y-12 justify-center items-center h-full px-4 text-center">
        {/* Title */}
        <h1 className="mt-20 mb-10 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#ffd700] leading-relaxed drop-shadow-lg">
          تیم کریری <span className='text-green-400'>امین</span> <span className='text-white'>راهنورد </span> <span className='text-red-500'>نیک</span> در کنار شماست
        </h1>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 lg:gap-16 w-full max-w-6xl">
          {[
            { icon: BullhornIcon, title: 'اطلاع‌رسانی سریع بارها' },
            { icon: MobileBIcon, title: 'سامانه بازارگاه' },
            { icon: TransportIcon, title: 'حمل نقل ترکیبی' },
            { icon: HeadPhoneIcon, title: 'واحد لجستیک' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center gap-y-5 bg-white/10 backdrop-blur-md rounded-3xl shadow-xl border border-white/20 p-6 transition-all duration-300 hover:-translate-y-4 hover:scale-105 cursor-pointer"
            >
              {/* Icon */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-[#ffd700] to-yellow-400 shadow-lg">
                <img width={60} src={item.icon} alt={item.title} />
              </div>

              {/* Title */}
              <h3 className="font-bold text-lg sm:text-xl text-white drop-shadow-md">
                {item.title}
              </h3>

              {/* Button */}
              <button className="relative group px-6 py-2 rounded-full font-bold text-[#192350] overflow-hidden cursor-pointer">
                <span className="absolute inset-0 bg-gradient-to-r from-[#ffd700] to-yellow-400 group-hover:scale-110 transition-transform duration-300 rounded-full"></span>
                <span className="relative z-10">کلیک کنید</span>
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default CareerSection;
