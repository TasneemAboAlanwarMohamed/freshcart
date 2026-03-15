'use client';

import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { faArrowsRotate, faEye, faPlus, faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { Product } from "../types/products.types";
import Ratings from "@/src/components/ui/Ratings";
import { addProductsToCart, getLoggedUserCart } from "../../cart/server/cart.actions";
import { toast } from "react-toastify";
import { setCartInfo } from "../../cart/store/cart.slice";
import { useAppDispatch } from "@/src/store/store";

export default function ProductsCard({info} : {info:Product}) {

    const {imageCover, price, priceAfterDiscount, title, category, ratingsAverage, ratingsQuantity, id } = info;

    const dispatch = useAppDispatch();

    const onSale = priceAfterDiscount ? priceAfterDiscount < price : false ;
    const discountPercentage = priceAfterDiscount ? Math.round(((price - priceAfterDiscount) / price) * 100) : 0 ;

    const handleAddToCart = async () => {
      try {
        const response = await addProductsToCart({productId: id});
        if(response.status === 'success'){
          toast.success(response.message);
          const cartInfo = await getLoggedUserCart();
          dispatch(setCartInfo(cartInfo));
        }
      } catch (error) {
        toast.error('Failed to add product to cart. Please try again.');
      }
    }

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition duration-200">
        <div className=" relative ">
          <Link href={`/product/${id}`} className="block">
          <img
            className="w-full h-60 object-contain bg-white"
            src={imageCover}
            alt={title}
          />
          </Link>
             <div>
                {
                    onSale && <span className="bg-red-500 text-white px-2 py-1 text-sm rounded absolute top-3 left-3">-{discountPercentage}</span>
                }
             </div>
             <div className="flex flex-col space-y-2 items-center absolute top-3 right-3">
                 <button className="bg-white size-8 rounded-full flex justify-center items-center shadow-sm hover:text-red-500 transition-colors duration-200">
                    <FontAwesomeIcon icon={faHeart} />
                 </button>
                 <button className="bg-white size-8 rounded-full flex justify-center items-center shadow-sm hover:text-primary-500 transition-colors duration-200">
                    <FontAwesomeIcon icon={faArrowsRotate} />
                 </button>
                 <Link className="bg-white size-8 rounded-full flex justify-center items-center shadow-sm hover:text-primary-500 transition-colors duration-200" href={`/product/${id}`}>
                 <FontAwesomeIcon icon={faEye} />
                 </Link>
             </div>

          <div className="p-4">
            <div className="flex flex-col  ">
              <span className="text-xs text-gray-500 mb-1">
                {category.name}
              </span>
              
                <h3 className="font-medium mb-1 cursor-pointer"><Link href={`/product/${id}`}>{title}</Link> </h3>
              
              <div className="flex items-center gap-2">
                <div className="flex text-yellow-400 mr-2">
                  <Ratings rating={ratingsAverage} />
                </div>
                <span className="text-xs text-gray-500">
                    {ratingsAverage} ({ratingsQuantity})
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
             <div className="space-x-2 flex items-center">
               <span className="font-bold text-lg text-primary-600">{priceAfterDiscount || price} EGP</span>
               {onSale && <span className="text-sm text-gray-500 line-through">{price} EGP</span>}
             </div>
              <button
              onClick={handleAddToCart}
              className="size-10 bg-primary-600 text-white flex justify-center items-center rounded-full hover:bg-primary-700 transition disabled:opacity-70">
                <FontAwesomeIcon icon={faPlus} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
