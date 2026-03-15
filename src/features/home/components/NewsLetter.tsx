import { faApple, faGooglePlay } from "@fortawesome/free-brands-svg-icons";
import { faArrowRight, faEnvelope, faLeaf, faStar, faTag, faTruck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default function NewsLetter() {
  return (
    <>
      <section className="py-16 bg-linear-to-b from-white to-gray-50">
        <div className="container mx-auto">
          <div className="bg-linear-to-br from-emerald-50 via-white to-teal-50 rounded-4xl border border-emerald-100/50 shadow-2xl shadow-emerald-500/10">
            <div className="grid lg:grid-cols-5 p-8 lg:p-14 gap-8">
              <div className="lg:col-span-3 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="size-14 bg-emerald-500 flex items-center justify-center rounded-2xl text-white shadow-lg shadow-emerald-500/30 text-xl">
                    <FontAwesomeIcon icon={faEnvelope} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">Newsletter</h3>
                    <p className="text-xs text-gray-500">50,000+ subscribers</p>
                  </div>
                </div>

                <div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-snug">
                    Get the Freshest Updates <span className="text-emerald-600">Delivered Free</span>
                  </h2>

                  <p className="text-gray-500 mt-3 text-lg">
                    Weekly recipes, seasonal offers & exclusive member perks.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2.5 border border-emerald-100 rounded-full shadow-sm backdrop-blur-sm bg-white/80 px-4 py-2.5">
                  <div className="size-7 flex items-center justify-center text-xs rounded-full bg-emerald-100 text-emerald-600">
                    <FontAwesomeIcon icon={faLeaf} />
                  </div>
                  <span className="text-sm font-medium text-gray-700">Fresh Picks Weekly</span>
                </div>

                  <div className="flex items-center gap-2.5 border border-emerald-100 rounded-full shadow-sm backdrop-blur-sm bg-white/80 px-4 py-2.5">
                  <div className="size-7 flex items-center justify-center text-xs rounded-full bg-emerald-100 text-emerald-600">
                   <FontAwesomeIcon icon={faTruck} />
                  </div>
                  <span className="text-sm font-medium text-gray-700">Free Delivery Codes</span>
                </div>

                  <div className="flex items-center gap-2.5 border border-emerald-100 rounded-full shadow-sm backdrop-blur-sm bg-white/80 px-4 py-2.5">
                  <div className="size-7 flex items-center justify-center text-xs rounded-full bg-emerald-100 text-emerald-600">
                    <FontAwesomeIcon icon={faTag} />
                  </div>
                  <span className="text-sm font-medium text-gray-700">Members-Only Deals</span>
                </div>
                </div>

                <div >
                    <div className="flex items-center gap-4">
                        <input type="email" placeholder="you@example.com" className="w-full rounded-2xl bg-white border-2 border-gray-200 placeholder-gray-400 py-4 pl-5 pr-5 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all shadow-sm text-base text-gray-800" />

                    <button type="submit" className="btn text-white space-x-2 flex items-center justify-center bg-emerald-500 rounded-2xl font-semibold shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/40 px-8 py-4 bg-linear-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-teal-500 hover:scale-[1.02] transition-all duration-200  ">
                        <span>Subscribe</span>
                        <FontAwesomeIcon icon={faArrowRight} />
                    </button>
                    </div>

                    <p className="text-xs text-gray-400 mt-3 pl-1">✨ Unsubscribe anytime. No spam, ever.</p>
                </div>
              </div>

              <div className="lg:col-span-2 lg:border-l lg:border-emerald-100 lg:pl-8">
                   <div className="bg-linear-to-br from-gray-900 to-gray-800 rounded-3xl p-8 text-white space-y-5 ">
                     
                        <span className="bg-emerald-500/20 text-emerald-400 rounded-full py-1.5 px-3 text-xs border border-emerald-500/30 font-semibold">📱 MOBILE APP</span>
                        <h3 className="text-2xl font-bold leading-tight">Shop Faster on Our App</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">Get app-exclusive deals & 15% off your first order.</p>
                    

                    <div className="space-y-3">
                        <Link href={''} className="flex gap-3 items-center bg-white/10 hover:bg-white/15 hover:scale-[1.02] rounded-xl px-4 py-3 transition-all duration-200 backdrop-blur-sm border border-white/10 ">
                        <FontAwesomeIcon className="text-xl" icon={faApple} />
                        <div className="flex flex-col ">
                            <span className=" text-gray-400 text-[10px]">DOWNLOAD ON</span>
                            <span className="text-sm font-semibold -mt-0.5">App Store</span>
                        </div>
                        </Link>

                         <Link href={''} className="flex gap-3 items-center bg-white/10 hover:bg-white/15 hover:scale-[1.02] rounded-xl px-4 py-3 transition-all duration-200 backdrop-blur-sm border border-white/10 ">
                        <FontAwesomeIcon className="text-xl" icon={faGooglePlay} />
                        <div className="flex flex-col ">
                            <span className=" text-gray-400 text-[10px]">GET IT ON</span>
                            <span className="text-sm font-semibold -mt-0.5">Google Play</span>
                        </div>
                        </Link>
                    </div>

                       <div className="flex items-center gap-2 pt-2 text-sm ">
                       <span className="text-yellow-400 text-xs">⭐⭐⭐⭐⭐</span>
                       <span className="text-gray-400">4.9 • 100K+ downloads</span>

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
