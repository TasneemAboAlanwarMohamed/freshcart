'use client';
import Ratings from "@/src/components/ui/Ratings";
import {
  faBolt,
  faCartShopping,
  faHeart,
  faMinus,
  faPlus,
  faRotateLeft,
  faShareNodes,
  faShieldHalved,
  faTruckFast,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Product } from "../../types/products.types";
import Link from "next/link";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/image-gallery.css";
import { useState } from "react";

export default function ProductInfo({ product }: { product: Product }) {

  const [count, setCount] = useState(1);

  const {
    images,
    ratingsAverage,
    ratingsQuantity,
    title,
    price,
    priceAfterDiscount,
    quantity,
    brand,
    category,
    description
  } = product;

  const onSale = priceAfterDiscount ? priceAfterDiscount < price : false;
  const discountPercentage = priceAfterDiscount
    ? Math.round(((price - priceAfterDiscount) / price) * 100)
    : 0;

  const isLowStock = quantity > 0 && quantity < 10;

  return (
    <>
      <section className="py-6" id="product-detail">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/4">
              <div className="bg-white rounded-xl shadow-sm p-4 sticky top-4">
                <ImageGallery items={images.map((image) => {
                    return {
                        original: image,
                        thumbnail: image
                    }
                })}
                showPlayButton = {false}
                showFullscreenButton = {false}
                showNav = {false}
                />
              </div>
            </div>

            {/* product info */}

            <div className="lg:w-3/4">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Link
                    href={""}
                    className="bg-primary-50 text-primary-700 text-xs px-3 py-1.5 rounded-full hover:bg-primary-100 transition "
                  >
                    {category.name}
                  </Link>
                  <span className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full ">
                    {brand.name}
                  </span>
                </div>

                <h1 className="text-2xl lg:text-3xl font-black text-gray-900 mb-3">
                  {title}
                </h1>

                <div className="flex items-center text-yellow-400 gap-3 mb-4">
                  {<Ratings rating={ratingsAverage} />}
                  <span className="text-sm text-gray-600">
                    {ratingsAverage} ({ratingsQuantity} reviews)
                  </span>
                </div>

                {/* price section */}
                <div className="flex items-center flex-wrap gap-3 mb-6">
                  <span className="text-3xl text-gray-900 font-bold">
                    {priceAfterDiscount || price} EGP
                  </span>
                  
                  {onSale && (
                    <>
                    <span className="text-lg text-gray-400 line-through">
                      {price} 
                    </span>
                    <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full font-medium">
                    Save {discountPercentage}%
                  </span>
                    </>
                    
                  )}
                </div>

                {/* stock status */}
                <div className="flex items-center gap-2 mb-6">
                  {quantity > 0 ? (
                    <span className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full bg-green-50 text-green-700">
                      <span
                        className={`size-2 rounded-full ${isLowStock ? "bg-yellow-600" : "bg-green-500"}`}
                      ></span>
                      {isLowStock
                        ? `only ${quantity} left, order soon!`
                        : "In Stock"}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full bg-red-50 text-red-700">
                      <span className="size-2 rounded-full bg-red-500"></span>
                      Out of Stock
                    </span>
                  )}
                </div>

                {/* description */}
                <div className="border-t border-gray-100 pt-5 mb-6">
                  <p className="text-gray-600 leading-relaxed">
                    {description}
                  </p>
                </div>

                {/* quantity selector */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2 ">
                    Quantity
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
                      <button
                      onClick={()=>{setCount(count - 1)}}
                       className="px-4 py-3 text-gray-600 hover:bg-gray-100 hover:text-primary-600 transition disabled:opacity-50">
                        <FontAwesomeIcon icon={faMinus} />
                      </button>
                      <input
                        type="number"
                        min={1}
                        value={count}
                        onChange={(e)=>{setCount(+e.target.value)}}
                        max={220}
                        className="w-16 text-center border-0 focus:ring-0 focus:outline-none text-lg font-medium"
                      />
                      <button
                       onClick={()=>{setCount(count + 1)}}
                      className="px-4 py-3 text-gray-600 hover:bg-gray-100 hover:text-primary-600 transition disabled:opacity-50">
                        <FontAwesomeIcon icon={faPlus} />
                      </button>
                    </div>
                    <span className="text-sm text-gray-500">
                      {quantity} in stock
                    </span>
                  </div>
                </div>

                {/* total price */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Price:</span>
                    <span className="text-2xl font-bold text-primary-600">
                      {(count * (priceAfterDiscount || price)).toFixed(2)} EGP
                    </span>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                  <button className="flex-1 text-white py-3.5 px-6 rounded-xl font-medium hover:bg-primary-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-600/25 bg-primary-600">
                    <FontAwesomeIcon icon={faCartShopping} /> Add to Cart
                  </button>

                  <button className="flex-1 bg-gray-900 text-white py-3.5 px-6 rounded-xl font-medium hover:bg-gray-800 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                    <FontAwesomeIcon icon={faBolt} /> Buy Now
                  </button>
                </div>

                {/* wishlist */}
                <div className="flex gap-3 mb-6">
                  <button className="flex-1 border-2 py-3 px-4 rounded-xl font-medium transition flex items-center justify-center gap-2 border-gray-200 text-gray-700 hover:border-primary-300 hover:text-primary-600">
                    <FontAwesomeIcon icon={faHeart} /> Add to Wishlist
                  </button>
                  <button className="border-2 border-gray-200 text-gray-700 py-3 px-4 rounded-xl hover:border-primary-300 hover:text-primary-600 transition">
                    <FontAwesomeIcon icon={faShareNodes} />
                  </button>
                </div>

                {/* banners */}
                <div className="border-t border-gray-100 pt-6">
                  <div className="grid grig-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center shrink-0">
                        <FontAwesomeIcon icon={faTruckFast} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 text-sm">Free Delivery</h4>
                        <p className="text-xs text-gray-500">Orders over $50</p>
                      </div>
                    </div>

                     <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center shrink-0">
                        <FontAwesomeIcon icon={faRotateLeft} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 text-sm">30 Days Return</h4>
                        <p className="text-xs text-gray-500">Money back</p>
                      </div>
                    </div>

                     <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center shrink-0">
                        <FontAwesomeIcon icon={faShieldHalved} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 text-sm">Secure Payment</h4>
                        <p className="text-xs text-gray-500">100% Protected</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
