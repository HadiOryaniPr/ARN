import React from 'react';
import truckMiniPic from './../assets/images/tr22.png';
import locationIcon from './../assets/images/icons/location.svg';
import stafIcon from './../assets/images/icons/staf.svg';
import supIcon from './../assets/images/icons/sup.svg';
import trucIcon from './../assets/images/icons/truck.svg';

const features = [
  { icon: trucIcon, label: 'ناوگان مدرن و بروز' },
  { icon: locationIcon, label: 'دارای شعب متعدد' },
  { icon: stafIcon, label: 'تیم مجرب عملیاتی' },
  { icon: supIcon, label: 'پشتیبانی سریع' },
];

const ContentSection = () => {
  return (
    <section className="flex flex-col-reverse lg:flex-row-reverse bg-gradient-to-l from-[#192350] via-[#ffd700] to-stone-100 text-black mt-20 justify-between items-center w-full px-5 lg:px-20 py-16 gap-12">
      
      {/* Text Section */}
      <div className="lg:w-1/2 text-center lg:text-right">
        <h3 className="text-xl md:text-2xl mb-3 font-bold">
          <span className="bg-[#192350] text-[#ffd700] z-50 px-2 py-1 rounded">دلا</span>یل انتخاب ما
        </h3>
        <h1 className="text-2xl bg-[#192350] md:text-4xl mb-5 font-extrabold leading-snug text-[#ffd700] p-2 rounded-full">
          چرا <span className="">امین راهنورد نیک</span> را انتخاب کنیم؟
        </h1>
        <p className="mt-5 text-xl md:text-xl max-w-lg mx-auto lg:mx-0 text-gray-800">
          شرکت حمل و نقل امین راهنورد نیک با توجه به گستردگی حوزه فعالیت های خود،
          نمایندگانی را در داخل کشور و دیگر نقاط دنیا متمرکز نموده است.
        </p>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="relative flex flex-col items-center justify-center gap-3 p-6 rounded-3xl bg-white/20 backdrop-blur-md border border-white/30 shadow-lg transition-transform duration-300 hover:-translate-y-3 hover:scale-105 cursor-pointer group"
            >
              <div className="p-4 rounded-full bg-gradient-to-br from-[#ffd700] to-yellow-400 shadow-xl group-hover:shadow-2xl transition-all duration-300">
                <img src={feature.icon} width={50} alt={feature.label} />
              </div>
              <span className="text-center font-bold text-gray-900 group-hover:text-[#192350] text-lg">
                {feature.label}
              </span>
              {/* Optional: subtle animated border */}
              <span className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-[#ffd700] transition-all duration-300"></span>
            </div>
          ))}
        </div>
      </div>

      {/* Image Section */}
      <div className="relative lg:w-1/2 flex justify-center items-center">
        <div className="bg-[#ffd700] absolute shadow-2xl skew-x-12 rounded-3xl w-3/4 h-2/3 top-10 hidden md:block"></div>
        <img
          className="relative z-10 scale-105 max-w-full h-auto rounded-2xl shadow-2xl"
          src={truckMiniPic}
          alt="Truck"
        />
      </div>
    </section>
  );
};

export default ContentSection;
