import { faArrowRight, faFire } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function DealsBanners() {
  return <>
  <section className="py-10">
     <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-6">
         <div className="deal relative overflow-hidden bg-linear-to-br from-emerald-500 to-emerald-700 text-white p-8 rounded-2xl">
            <div className="size-40 rounded-full bg-white/10 absolute top-0 right-0 -translate-y-1/2 translate-x-1/2"></div>
             <div className="size-32 rounded-full bg-white/10 absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2"></div>
              <div className="space-x-2 mb-4 bg-white/20 text-sm rounded-full px-3 py-1 max-w-40 ">
            <span>🔥</span>
            <span>Deal of the Day</span>
           </div>

           <h3 className="text-2xl md:text-3xl font-bold mb-2">Fresh Organic Fruits</h3>

           <p className="text-white/80 mb-4">Get up to 40% off on selected organic fruits</p>

           <div className="flex items-center gap-3 mb-6">
            <h3 className="text-3xl font-bold">40% OFF</h3>
            <h5 className=" font-semibold"><span className="text-white/80 text-sm">Use code:</span> ORGANIC40</h5>
           </div>

           <button className="btn flex gap-2 items-center text-primary-600 rounded-full px-5 py-3 bg-white hover:bg-gray-100 transition-colors">
            <span>Shop Now</span>
            <FontAwesomeIcon icon={faArrowRight} />
           </button>
         </div>

         <div className="deal relative overflow-hidden bg-linear-to-br from-orange-500 to-orange-700 text-white p-8 rounded-2xl">
            <div className="size-40 rounded-full bg-white/10 absolute top-0 right-0 -translate-y-1/2 translate-x-1/2"></div>
             <div className="size-32 rounded-full bg-white/10 absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2"></div>
              <div className="space-x-2 mb-4 bg-white/20 text-sm rounded-full px-3 py-1 max-w-40 ">
            <span>✨</span>
            <span>New Arrivals</span>
           </div>

           <h3 className="text-2xl md:text-3xl font-bold mb-2">Exotic Vegetables</h3>

           <p className="text-white/80 mb-4">Discover our latest collection of premium vegetables</p>

           <div className="flex items-center gap-3 mb-6">
            <h3 className="text-3xl font-bold">25% OFF</h3>
            <h5 className=" font-semibold"><span className="text-white/80 text-sm">Use code:</span> FRESH25</h5>
           </div>

           <button className="btn flex gap-2 items-center text-orange-600 rounded-full px-5 py-3 bg-white hover:bg-gray-100 transition-colors">
            <span>Explore Now</span>
            <FontAwesomeIcon icon={faArrowRight} />
           </button>
         </div>
        </div>
     </div>
  </section>
  </>
}
