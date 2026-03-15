'use client';

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import sliderImage from '../../../assets/images/home-slider-1.png'
import {Pagination, Navigation, Autoplay} from 'swiper/modules';
import "swiper/css/pagination";
import "swiper/css/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

export default function Slider() {
  return (
    <>
      <section className="relative">
        <Swiper loop={true} modules={[Pagination, Navigation, Autoplay]}
         pagination={{clickable: true}}
          navigation={{
            prevEl: '.custom-prev',
            nextEl: '.custom-next'
          }}
          autoplay={{delay: 5000}}
          >
          <SwiperSlide>
            <div style = {{
                backgroundImage: `url(${sliderImage.src})  `,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
            className="h-100"
            >
              <div className="overlay text-white py-24 bg-linear-to-r from-primary-500/95 to-primary-500/40 h-full">
                <div className="container space-y-4 px-20">
                    <h2 className="text-3xl font-bold max-w-96">Fresh Products Delievered to your Door</h2>
                    <p>Get 20% off your first order</p>
                    <div className="space-x-3">
                        <button className="btn bg-white text-primary-500 border-2 border-white hover:scale-105 transition-transform duration-200 ">Shop Now</button>
                        <button className="btn border-2 border-white/50 text-white bg-transparent hover:scale-105 transition-transform duration-200">View Deals</button>
                    </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div style = {{
                backgroundImage: `url(${sliderImage.src})  `,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
            className="h-100"
            >
              <div className="overlay text-white py-24 bg-linear-to-r from-primary-500/95 to-primary-500/40 h-full">
                <div className="container space-y-4 px-20">
                    <h2 className="text-3xl font-bold max-w-96">Premium Quality Guaranteed</h2>
                    <p>Fresh from farm to your table</p>
                    <div className="space-x-3">
                        <button className="btn bg-white text-primary-500 border-2 border-white hover:scale-105 transition-transform duration-200 ">Shop Now</button>
                        <button className="btn border-2 border-white/50 text-white bg-transparent hover:scale-105 transition-transform duration-200">Learn More</button>
                    </div>
                </div>
              </div>
            </div>
          </SwiperSlide>


<SwiperSlide>
            <div style = {{
                backgroundImage: `url(${sliderImage.src})  `,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
            className="h-100"
            >
              <div className="overlay text-white py-24 bg-linear-to-r from-primary-500/95 to-primary-500/40 h-full">
                <div className="container space-y-4 px-20">
                    <h2 className="text-3xl font-bold max-w-96">Fast & Free Delivery</h2>
                    <p>Same day delivery available</p>
                    <div className="space-x-3">
                        <button className="btn bg-white text-primary-500 border-2 border-white hover:scale-105 transition-transform duration-200 ">Order Now</button>
                        <button className="btn border-2 border-white/50 text-white bg-transparent hover:scale-105 transition-transform duration-200">Delivery info</button>
                    </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>

        <button className="custom-next absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-primary-500 rounded-full z-10 size-10 flex items-center justify-center ">
            <FontAwesomeIcon icon={faChevronRight} className="text-lg" />
        </button>

        <button className="custom-prev absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-primary-500 rounded-full z-10 size-10 flex items-center justify-center ">
            <FontAwesomeIcon icon={faChevronLeft} className="text-lg" />
        </button>
      </section>
    </>
  );
}
