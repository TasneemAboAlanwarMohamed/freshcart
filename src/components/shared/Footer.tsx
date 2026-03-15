import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";
import {
  faCreditCard,
  faEnvelope,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import freshCartLogo from "../../assets/images/freshcart-logo.svg";

export default function Footer() {
  return (
    <>
      <footer className = 'bg-gray-900  py-8'>
        <div className="container text-gray-400">
          <div className="grid md:grid-cols-2 xl:grid-cols-6 gap-6 my-5">
            <div className="xl:col-span-2 space-y-5 mr-10">
              <img className="bg-white py-2 px-4 rounded-xl cursor-pointer" src={freshCartLogo.src} alt="FreshCart Logo" />
              <p className="text-sm leading-relaxed">
                FreshCart is your one-stop destination for quality products.
                From fashion to electronics, we bring you the best brands at
                competitive prices with a seamless shopping experience.
              </p>

              <ul className="*:space-x-2 *:text-sm ">
                <li>
                  <FontAwesomeIcon className="text-primary-400" icon={faPhone} />
                  <a className="hover:text-primary-400 transition-colors duration-200 " href="tel:+1 (800) 123-4567">+1 (800) 123-4567</a>
                </li>

                <li className="my-2">
                  <FontAwesomeIcon className="text-primary-400" icon={faEnvelope} />
                  <a className="hover:text-primary-400 transition-colors duration-200 " href="mailto:support@freshcart.com">
                    support@freshcart.com
                  </a>
                </li>

                <li>
                  <FontAwesomeIcon className="text-primary-400" icon={faLocationDot} />
                  <span>123 Commerce Street, New York, NY 10001</span>
                </li>
              </ul>

              <ul className="flex gap-4 items-center">
                <li >
                  <Link className="w-10 h-10 rounded-full bg-gray-800 text-gray-400 flex justify-center items-center hover:bg-primary-600 hover:text-white
                  transition-colors duration-200" href={"/"}>
                    <FontAwesomeIcon className=" " icon={faFacebookF} />
                  </Link>
                </li>

                <li>
                   <Link className="w-10 h-10 rounded-full bg-gray-800 text-gray-400 flex justify-center items-center hover:bg-primary-600 hover:text-white
                  transition-colors duration-200" href={"/"}>
                    <FontAwesomeIcon icon={faTwitter} />
                  </Link>
                </li>

                <li>
                   <Link className="w-10 h-10 rounded-full bg-gray-800 text-gray-400 flex justify-center items-center hover:bg-primary-600 hover:text-white
                  transition-colors duration-200" href={"/"}>
                    <FontAwesomeIcon icon={faInstagram} />
                  </Link>
                </li>

                <li>
                   <Link className="w-10 h-10 rounded-full bg-gray-800 text-gray-400 flex justify-center items-center hover:bg-primary-600 hover:text-white
                  transition-colors duration-200" href={"/"}>
                    <FontAwesomeIcon icon={faYoutube} />
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className='text-white font-bold text-xl pb-5'>Shop </h2>
              <ul className="space-y-3 *:hover:text-primary-400 *:transition-colors *:duration-200 *:text-sm">
                <li>
                  <Link href={""}> All Products</Link>
                </li>

                <li>
                  <Link href={""}> Categories</Link>
                </li>

                <li>
                  <Link href={""}> Brands</Link>
                </li>

                <li>
                  <Link href={""}> Electronics</Link>
                </li>

                <li>
                  <Link href={""}> Men's Fashion</Link>
                </li>

                <li>
                  <Link href={""}> Women's Fashion</Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className='text-white font-bold text-xl pb-5'>Account </h2>
              <ul className="space-y-3 *:hover:text-primary-400 *:transition-colors *:duration-200 *:text-sm">
                <li>
                  <Link href={""}> My Account</Link>
                </li>

                <li>
                  <Link href={""}> Order History</Link>
                </li>

                <li>
                  <Link href={""}> Wishlist</Link>
                </li>

                <li>
                  <Link href={""}> Shopping Cart</Link>
                </li>

                <li>
                  <Link href={""}> Sign In</Link>
                </li>

                <li>
                  <Link href={""}> Create Account</Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className='text-white font-bold text-xl pb-5'>Support </h2>
              <ul className="space-y-3 *:hover:text-primary-400 *:transition-colors *:duration-200 *:text-sm">
                <li>
                  <Link href={""}> Contact Us</Link>
                </li>

                <li>
                  <Link href={""}> Help Center</Link>
                </li>

                <li>
                  <Link href={""}> Shipping Infot</Link>
                </li>

                <li>
                  <Link href={""}> Returns & Refunds</Link>
                </li>

                <li>
                  <Link href={""}> Track Order</Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className='text-white font-bold text-xl pb-5'>Legal </h2>
              <ul className="space-y-3 *:hover:text-primary-400 *:transition-colors *:duration-20 *:text-sm">
                <li>
                  <Link href={"/privacy-policy"}> Privacy Policy</Link>
                </li>

                <li>
                  <Link href={"/terms"}> Terms of Service</Link>
                </li>

                <li>
                  <Link href={""}> Cookie Policy</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:flex justify-between items-center py-6 border-t border-gray-800">
            <div>
              <p>
                &copy; {new Date().getFullYear()} FreshCart. All rights
                reserved.
              </p>
            </div>

            <div className="flex gap-3">
              <span>
                <FontAwesomeIcon icon={faCreditCard} /> Visa
              </span>
              <span>
                <FontAwesomeIcon icon={faCreditCard} /> Mastercard
              </span>
              <span>
                <FontAwesomeIcon icon={faCreditCard} /> PayPal
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
