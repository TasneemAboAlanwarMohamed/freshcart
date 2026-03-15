import { faArrowRight, faHeart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";


export default function WishlistScreen() {
  return <>
  
  <section className="py-20">
    <div className="max-w-sm mx-auto text-center mb-10">

    <div className="w-20 h-20 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-6">
        <FontAwesomeIcon icon={faHeart} className="text-3xl text-gray-400"/>
    </div>

    <h2 className="text-xl font-bold text-gray-900 mb-2"> Your wishlist is empty </h2>

    <p className="text-gray-500 text-sm mb-6">Browse products and save your favorites here.</p>

    <div className="flex flex-col gap-3">

       <Link href={'/products'} className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors">
       Browse Products
       <FontAwesomeIcon icon={faArrowRight} className="text-sm"/>
       </Link>
    </div>

  </div>
  </section>
 

  </>
}
