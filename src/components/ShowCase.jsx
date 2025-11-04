import React from 'react'
import ShowCommon from './Common/ShowCommon'
import show1 from '../assets/Images/show1.png'
import CommonHead from './Common/CommonHead'
import show2 from '../assets/Images/show2.png'
import show3 from '../assets/Images/show3.png'
import show4 from '../assets/Images/show4.png'
import { IoIosArrowDroprightCircle } from "react-icons/io";

const ShowCase = () => {
  return (
    <>
    <section id='showcase' className='mt-[95px] px-4'>
        <div className="head">
            <CommonHead common2={'Recent Showcase'}/>
        </div>
        <div className='container mt-[85px] flex flex-wrap gap-18'>
            <div className="left-con flex flex-col gap-[88px]">
                <ShowCommon img={show1} head={'Web UI design'} ptext={'Creative  UI design'}/>
                <ShowCommon img={show2} head={'UI Design'} ptext={'Creative Rebranding for logo'}/>
            </div>
            <div className="right-con flex flex-col gap-[88px]">


                <div className='flex justify-end'>

                <a className='flex items-center justify-start font-DM font-normal text-white text-[20px] mt-[74px] bg-black w-[248px] h-[48px] rounded-full gap-[10px] p-[10px]' to={'/'}> <IoIosArrowDroprightCircle className='w-[28px] h-[28px] rounded-full text-white bg-black text-[40px]'/> Start your Free Trial </a>
                </div>


                <ShowCommon img={show3} head={'UI Design'} ptext={'Creative Rebranding for logo'}/>
                <ShowCommon img={show4} head={'UI Design'} ptext={'Creative Rebranding for logo'}/>
            </div>
        </div>



    </section>
    </>
  )
}

export default ShowCase