import React from 'react'
import bannerOverlay from '../assets/Images/BannerOverlay.png'
import bannerPattern from '../assets/Images/Ornament 1.png'
import { IoIosArrowDroprightCircle } from "react-icons/io";
import brand1 from '../assets/Images/b1.png'
import brand2 from '../assets/Images/b2.png'
import brand3 from '../assets/Images/b3.png'
import brand4 from '../assets/Images/b4.png'
import bannerImg from '../assets/Images/BannerImg.png'

const Banner = () => {
  return (
    <>
    <section className='bg-[#0c0c0c] pt-[102px] pb-[86px] relative px-3 lg:px-0'>
      {/* -------------------Overlays-------------------- */}
      <div style={{background:`url(${bannerOverlay})`, backgroundRepeat:'no-repeat', backgroundSize: 'cover', backgroundPosition: 'center'}} className='w-full h-full absolute top-0 left-0'>
      </div>
      <div className="pattern w-[183px] absolute left-0 top-[178px] hidden lg:block">
        <img src={bannerPattern} alt="pattern" />
      </div>


      {/* ----------------Banner content------------------ */}
      <div className="container">
        <div className="banner_row flex flex-wrap">
          <div className="banner_text">
            <h1 className='text-[40px] lg:text-[61px] font-semibold font-roboto-sherif text-primary lg:w-[585px]'>
              Ready to take your <span className='text-brand'>Business Growth</span> to the next level?
            </h1>
            <p className='w-full lg:w-[548px] text-lg font-DM font-normal text-primary mt-6 mb-8'>Lorem ipsum dolor sit amet, consectetur adipiscing elit- et ut massa libero egestas malesuada viverra gravida libero cursus nulla leo pulvinar.</p>

            <a className='flex items-center justify-start font-DM font-normal text-black text-[20px] bg-amber-50 w-[248px] h-[48px] rounded-full gap-[10px] p-[10px]' to={'/'}> <IoIosArrowDroprightCircle className='w-[28px] h-[28px] rounded-full text-black bg-[white] text-[40px]'/> Start your Free Trial </a>

            <p className='text-xl text-brand font-semibold font-roboto-sherif mt-[40px] lg:mt-[200px]'> Trusted by Leading Brands</p>

            <div className='flex flex-wrap gap-[10px]'>
              <img className='w-[84px] lg:w-[147px]' src={brand1} alt="Brand" />
              <img className='w-[84px] lg:w-[147px]' src={brand2} alt="Brand" />
              <img className='w-[84px] lg:w-[147px]' src={brand3} alt="Brand" />
              <img className='w-[84px] lg:w-[221px]' src={brand4} alt="Brand" />
            </div>
          </div>
          <div className="banner_img w-full lg:w-[840px]">
            <img src={bannerImg} alt="Banner Image" />
          </div>
        </div>
      </div>

    </section>
    
    </>
  )
}

export default Banner