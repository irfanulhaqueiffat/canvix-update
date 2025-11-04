import React from 'react'
import logo from '../assets/Images/logo.png'
import { SlSocialFacebook } from "react-icons/sl";
import { PiInstagramLogoThin } from "react-icons/pi";
import { PiLinkedinLogoLight } from "react-icons/pi";

const Footer = () => {



        const footerItems = [
        {
            footerContent: 'Home',
            footerLinks: '/'
        },
        {
            footerContent: 'Home 2',
            footerLinks: '/'
        },
        {
            footerContent: 'About',
            footerLinks: '/',
        },
        {
            footerContent: 'Contact Us',
            footerLinks: '/',
        },
        {
            footerContent: 'Portfolio',
            footerLinks: '/',
        },
        {
            footerContent: 'Portfolio Single',
            footerLinks: '/',
        },
    ]


        const utiItems = [
        {
            utiContent: 'Style Guide',
            utiLinks: '/'
        },
        {
            utiContent: 'Instruction',
            utiLinks: '/'
        },
        {
            utiContent: 'License',
            utiLinks: '/',
        },
        {
            utiContent: 'Changelog',
            utiLinks: '/',
        },
        {
            utiContent: 'Error  404 ',
            utiLinks: '/',
        },
        {
            utiContent: 'Password Protected ',
            utiLinks: '/',
        },
    ]





  return (
    <>
    <section id='footer' className='bg-black mt-[111px] pt-24 pb-15 px-3'>
        <div className='Main container flex flex-wrap lg:flex-nowrap gap-5 lg:gap-35 justify-center lg:justify-start  items-center lg:items-start'>
            <div className="col1">
                <div className="logo w-50">
                    <img src={logo} alt="logo" />
                </div>
                <p className='w-full lg:w-[357px] font-DM font-normal text-[18px] text-primary mt-6'>We’re a team of strategic creator and digital innovator, united focus in our pursuit of mastery and joyful.</p>
            </div>
            <div className="col2 flex flex-col gap-4">
                <h2 className='w-17 font-roboto-sherif font-semibold text-[20px] text-primary'>Pages</h2>
                {
                    footerItems.map((item ,i)=>{
                        return(
                            <ul>
                                <li>
                                    <a key={i} className='text-xl hover:text-brand font-normal text-primary font-DM' to={item.footerLinks}>{item.footerContent}</a>
                                </li>
                            </ul>
                        )
                    })
                }
            </div>
            <div className="col3 flex flex-col gap-4">
                <h2 className='w-17 font-roboto-sherif font-semibold text-[20px] text-primary w-fit'>Utility Pages</h2>
                {
                    utiItems.map((item ,i)=>{
                        return(
                            <ul>
                                <li>
                                    <a key={i} className='text-xl hover:text-brand font-normal text-primary font-DM' to={item.utiLinks}>{item.utiContent}</a>
                                </li>
                            </ul>
                        )
                    })
                }
            </div>
            <div className="col4 w-full">
                <h2 className='w-17 font-roboto-sherif font-semibold text-[20px] text-primary'>Subscribe </h2>

                <div className='bg-primary h-14 w-full lg:w-[433px] rounded-3xl flex items-center justify-between pl-4 pr-4 mt-4'>
                    <input type="text" placeholder='Enter your email here' className='border-none outline-none font-DM font-normal w-[60%] text-black text-[12px] lg:text-[18px] placeholder:text[12px] lg:placeholder:text[18px] placeholder:text-black placeholder:font-DM placeholder:font-normal' />
                    <a className='font-DM font-normal text-primary tetx-[12px] lg:text-[18px] bg-black pt-3 pb-3 pr-4 pl-4 w-[40%] rounded-3xl'>Subscribe</a>
                </div>
            </div>
        </div>

        <div className="main-bottom container">
            <div className="devider w-full mt-[101px] mb-9 border-solid border-t-[1px] border-primary"></div>

            <div className="botom-item flex flex-wrap lg:flex-nowrap gap-3 lg:gap-0 items-start justify-between">
                <div className="bCon1">
                    <h2 className=' font-roboto-sherif font-semibold text-[20px] text-primary'>Copyright by</h2>
                    <p className='w-full lg:w-[357px] font-DM font-normal text-[18px] text-primary mt-6'>Designed by Iconstica.com</p>
                    </div>
                <div className="bCon2">
                    <h2 className=' font-roboto-sherif font-semibold text-[20px] text-primary'>Contact Us</h2>
                    <p className='w-full lg:w-[357px] font-DM font-normal text-[18px] text-primary mt-6'>+0 12 457 4578</p>
                </div>
                <div className="bCon3">
                    <h2 className=' font-roboto-sherif font-semibold text-[20px] text-primary'>Address</h2>
                    <p className='w-full lg:w-[357px] font-DM font-normal text-[18px] text-primary mt-6'>119 Tanglewood Lane Gulfport, MS 39503</p>
                </div>
                <div className="bCon4 flex flex-wrap items-start gap-7">
                    <div className="social w-13 h-13 bg-primary rounded-full font-DM text-black text-3xl flex justify-center items-center"><a href="#"><SlSocialFacebook/></a></div>
                    <div className="social w-13 h-13 bg-primary rounded-full font-DM text-black text-3xl flex justify-center items-center"><a href="#"><PiInstagramLogoThin/></a></div>
                    <div className="social w-13 h-13 bg-primary rounded-full font-DM text-black text-3xl flex justify-center items-center"><a href="#"><PiLinkedinLogoLight/></a></div>
                </div>
            </div>

        </div>

    </section>
    
    
    </>
  )
}

export default Footer