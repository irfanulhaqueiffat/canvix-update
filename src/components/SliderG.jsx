import React from 'react'
import CommonSlider from './Common/CommonSlider'
import sl1 from '../assets/Images/SL1.png'
import "slick-carousel/slick/slick.css";
import Slider from "react-slick";


const SliderG = () => {


    var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };



  return (
    <>
    <section id='slider' className='mt-[103px]'>
        <div className="container">

          <Slider className={settings}>
            <div>

            <CommonSlider img={sl1} h21={'“Be genuine in your assessment, and provide constructive feedback to benefit both potential customers and the company providing the product or service.”'} h22={'Jacqueline Miller'} h23={'CEO of an eduport'}/>
            </div>
            <div>

            <CommonSlider img={sl1} h21={'“Be genuine in your assessment, and provide constructive feedback to benefit both potential customers and the company providing the product or service.”'} h22={'Jacqueline Miller'} h23={'CEO of an eduport'}/>
            </div>
          </Slider>
            
        </div>
        

    </section>
    
    </>
  )
}

export default SliderG