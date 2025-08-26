import React from 'react';
import { IranMap } from 'react-iran-map'
import mapData from './data-map'
const Agancy = () => {
  return (
    <div className="flex flex-col-reverse lg:flex-row justify-between items-center w-full mt-10 lg:mt-20 px-5 lg:px-16 gap-10">
      
      {/* Left Section (Text) */}
      <div className="bg-[#192350] w-full h-130 lg:w-1/2 text-right text-white p-6 md:p-10 rounded-2xl">
        <h1 className="text-2xl md:text-4xl lg:text-5xl font-extrabold leading-snug">
          سرعت ، دقت ، امنیت
        </h1>
        <h3 className="text-lg md:text-xl lg:text-2xl font-bold mt-6 md:mt-10 leading-relaxed">
          ارائه خدمات حمل و نقل کالا به اقصی نقاط{" "}
          <span className="bg-[#ffd700] px-2 md:px-6 text-[#192350] inline-block mt-2 md:mt-0">
            ایران و جهان
          </span>
        </h3>
        <p className="text-sm md:text-lg font-light mt-6 md:mt-10 leading-relaxed">
          شرکت حمل و نقل امین راهنورد نیک با توجه به گستردگی حوزه فعالیت های خود،
          نمایندگانی را در داخل کشور و دیگر نقاط دنیا متمرکز نموده است. در ذیل به
          تعدادی از نمایندگان شرکت حمل و نقل داخلی و بین المللی امین راهنورد نیک
          اشاره می گردد.
        </p>

        {/* Stats Section */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-6 md:gap-12 mt-8 md:mt-12">
          <div className="text-center">
            <h1 className="text-2xl md:text-3xl font-extrabold">7</h1>
            <h3 className="text-sm md:text-lg">نمایندگی</h3>
          </div>
          <div className="text-center">
            <h1 className="text-2xl md:text-3xl font-extrabold">300</h1>
            <h3 className="text-sm md:text-lg">وسایل نقلیه</h3>
          </div>
          <div className="text-center">
            <h1 className="text-2xl md:text-3xl font-extrabold">1000+</h1>
            <h3 className="text-sm md:text-lg">رانندگان تحت پوشش</h3>
          </div>
        </div>
      </div>

      {/* Right Section (Image) */}
      <div className="w-full lg:w-1/2 h-130 flex justify-center">
       <IranMap
        data={mapData}
        colorRange='30, 70, 181'
        width={600}
        textColor='#fff'
        defaultSelectedProvince='fars'
        deactiveProvinceColor='#eee'
        selectedProvinceColor='#ffd700'
        tooltipTitle=' تعداد نمایندگی های فعال '
      />
        {/* <img
          className="max-w-full h-auto rounded-2xl shadow-lg"
          src={iranMap}
          alt="Iran Map"
        /> */}
      </div>
    </div>
  );
};

export default Agancy;
