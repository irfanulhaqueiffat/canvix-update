import React from 'react'
import CommonHead from './Common/CommonHead'
import SingleServiseCard from './Common/SingleServiseCard'
import { BsVectorPen } from "react-icons/bs";
import { LuPencil } from "react-icons/lu";
import { HiOutlineSpeakerphone } from "react-icons/hi";
import { IoColorPaletteOutline } from "react-icons/io5";
import { IoPersonOutline } from "react-icons/io5";
import { TbDiamond } from "react-icons/tb";

const Services = () => {
  return (
    <>
    <div className='container my-[100px]'>

    <CommonHead common1={'Our Services'} common2={'High-impact services for your business'}/>
    <div className='flex flex-wrap items-center gap-5 lg:gap-[66px] mt-20'>
      <SingleServiseCard cardIcon={<LuPencil className='text-2xl lg:text-4xl'/>} cardHeading={'Content Marketing '} cardText={'Our team creates engaging and shareable content that resonates with your audience, drives organic traffic'}/>
      <SingleServiseCard cardIcon={<BsVectorPen className='text-2xl lg:text-4xl'/>} cardHeading={'Graphic Design '} cardText={'Unlock the power of visual storytelling with our expert graphic design services tailored to elevate your brand and captivate.'}/>
      <SingleServiseCard cardIcon={<HiOutlineSpeakerphone className='text-2xl lg:text-4xl'/>} cardHeading={'Digital Marketing '} cardText={'Elevate your brands online presence with our data-driven digital marketing strategies. From SEO and content marketing'}/>
      <SingleServiseCard cardIcon={<IoColorPaletteOutline className='text-2xl lg:text-4xl'/>} cardHeading={'Web Design'} cardText={'We specialize in creating visually stunning, user-friendly websites that align with your brand identity and deliver an exceptional.'}/>
      <SingleServiseCard cardIcon={<IoPersonOutline className='text-2xl lg:text-4xl'/>} cardHeading={'IT Consulting'} cardText={'IT consulting, or information technology consulting, refers to the practice of providing advisory and implementation services'}/>
      <SingleServiseCard cardIcon={<TbDiamond className='text-2xl lg:text-4xl'/>} cardHeading={'Brand Identity '} cardText={'It involves creating a unique and recognizable identity that sets the brand apart from competitors and resonates with the target audience.'}/>
    </div>
    </div>
    
    </>
  )
}

export default Services