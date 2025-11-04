import React from 'react'
import Aboutimg from '../assets/Images/AboutUs.png'
import { IoIosArrowDroprightCircle } from "react-icons/io";
import CountUp from 'react-countup';

const AboutUs = () => {
  return (
    <>

        <section className='bg-[#0c0c0c] pt-[102px] pb-[86px] relative px-3 lg:px-0'>
    
    
          {/* ----------------About content------------------ */}
          <div className="container">
            <div className="banner_row flex flex-wrap items-center">

              <div className="banner_img w-full lg:w-[840px]">
                <img src={Aboutimg} alt="Banner Image" />
              </div>

              <div className="banner_text">
                <p className='text-xl text-brand font-semibold font-roboto-sherif mt-[40px] lg:mt-[200px]'> About Us</p>
                <h1 className='text-[40px] lg:text-[61px] font-semibold font-roboto-sherif text-primary lg:w-[585px]'>
                  The core mission behind all our work
                </h1>
                <p className='w-full lg:w-[548px] text-lg font-DM font-normal text-primary mt-6 mb-8'>Lorem ipsum dolor sit amet, consectetur adipiscing elit metus ut tortor purus tincidunt sed lectus ut eros, turpis tincidunt id.</p>

                <div className="flex gap-15">
                    <div className="count-1">
                        <h2 className='font-semibold font-roboto-sherif text-[40px] text-brand flex items-center gap-3 w-[147px]'><CountUp end={330} duration={3} />+</h2>
                        <p className=' text-lg font-DM font-normal text-primary mt-2 mb-8'>Companies helped</p>
                    </div>
                    <div className="count-2">
                        <h2 className='font-semibold font-roboto-sherif text-[40px] text-brand flex items-center gap-3'><CountUp end={230} duration={3} />+</h2>
                        <p className=' text-lg font-DM font-normal text-primary mt-2 mb-8'>Revenue generated</p>
                    </div>
                </div>
    
                <a className='flex items-center justify-start font-DM font-normal text-black text-[20px] bg-amber-50 w-[248px] h-[48px] rounded-full gap-[10px] p-[10px]' to={'/'}> <IoIosArrowDroprightCircle className='w-[28px] h-[28px] rounded-full text-black bg-[white] text-[40px]'/> Start your Free Trial </a>
    
    
              </div>
            </div>
          </div>
    
        </section>
    
    </>
  )
}

export default AboutUs