import React from 'react';
import truckMiniPic from './../assets/images/tr22.png'
import locationIcon from './../assets/images/icons/location.svg'
import stafIcon from './../assets/images/icons/staf.svg'
import supIcon from './../assets/images/icons/sup.svg'
import trucIcon from './../assets/images/icons/truck.svg'

const ContentSection = () => {
  return (
    <div className="flex flex-col-reverse lg:flex-row-reverse mt-20 justify-between items-center w-full px-5 lg:px-20 py-10 gap-10">
      
      {/* Right Side (Text Section) */}
      <div className="lg:w-1/2 text-center lg:text-right">
        <h3 className="text-xl md:text-2xl mb-3 font-bold">
          <span className="bg-[#ffd700] px-1">دلا</span>یل انتخاب ما
        </h3>
        <h1 className="text-2xl md:text-4xl mb-3 font-bold leading-snug">
          چرا <span>امین راهنورد نیک</span> را انتخاب کنیم؟
        </h1>
        <p className="mt-5 text-sm md:text-base max-w-lg mx-auto lg:mx-0">
          شرکت حمل و نقل امین راهنورد نیک با توجه به گستردگی حوزه فعالیت های خود،
          نمایندگانی را در داخل کشور و دیگر نقاط دنیا متمرکز نموده است.
        </p>

        {/* Icons Section */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-6 mt-10">
          <img className="bg-gray-200 rounded-2xl p-2 w-14 h-14" src={trucIcon} alt="Truck" />
          <img className="bg-gray-200 rounded-2xl p-2 w-14 h-14" src={locationIcon} alt="Location" />
          <img className="bg-gray-200 rounded-2xl p-2 w-14 h-14" src={stafIcon} alt="Staff" />
          <img className="bg-gray-200 rounded-2xl p-2 w-14 h-14" src={supIcon} alt="Support" />
        </div>
      </div>

      {/* Left Side (Image Section) */}
      <div className="relative lg:w-1/2 flex justify-center">
        <div className="bg-[#ffd700] absolute -z-10 skew-x-12 rounded-3xl w-3/4 h-2/3 top-10 hidden md:block"></div>
        <img
          className="scale-105 max-w-full h-auto"
          src={truckMiniPic}
          alt="Truck"
        />
      </div>
    </div>
  );
};


export default ContentSection;
