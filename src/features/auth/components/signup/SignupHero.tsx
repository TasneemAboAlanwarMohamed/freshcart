import { faShieldHalved, faStar, faTruckFast } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import reviewImage from '../../../../assets/images/review-author.png';

export default function signupHero() {
  return (
    <>
    <div className="hero space-y-8 py-10">
        <div className="welcome-msg">
            <h2 className="text-4xl font-bold">Welcome to <span className="text-primary-600">FreshCart</span></h2>

        <p className="text-xl mt-2">Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.</p>

        </div>

        <ul className="*:flex *:items-center *:gap-4 space-y-6">
            <li>
                <div className="icon size-10 text-primary-600 bg-primary-300 rounded-full flex justify-center items-center text-lg">
                    <FontAwesomeIcon icon={faStar} />
                </div>
                <div className="content">
                    <h3 className="font-semibold text-lg">Premium Quality</h3>
                    <p className="text-gray-600">Premium quality products sourced from trusted suppliers.</p>
                </div>
            </li>

             <li>
                <div className="icon size-10 text-primary-600 bg-primary-300 rounded-full flex justify-center items-center text-lg">
                    <FontAwesomeIcon icon={faTruckFast} />
                </div>
                <div className="content">
                    <h3 className="font-semibold text-lg">Fast Delivery</h3>
                    <p className="text-gray-600">Same-day delivery available in most areas</p>
                </div>
            </li>

             <li>
                <div className="icon size-10 text-primary-600 bg-primary-300 rounded-full flex justify-center items-center text-lg">
                    <FontAwesomeIcon icon={faShieldHalved} />
                </div>
                <div className="content">
                    <h3 className="font-semibold text-lg">Secure Shopping</h3>
                    <p className="text-gray-600">Your data and payments are completely secure</p>
                </div>
            </li>
        </ul>

        <div className="review p-6 bg-white rounded-xl shadow-md space-y-4">
            <div className="flex items-center gap-3">
                <img className="size-12 rounded-full" src={reviewImage.src} alt="Sarah Johnson review image" />
                <div>
                    <h3>Sarah Johnson</h3>
                    <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
                    <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
                    <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
                    <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
                    <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
                </div>
            </div>

            <blockquote>
                <p className="text-gray-600 italic">
                    "FreshCart has transformed my shopping experience. The quality of the products is outstanding, and the delivery is always on time. Highly recommend!"
                </p>
            </blockquote>
        </div>

    </div>
    </>
  )
}
