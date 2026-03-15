"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBabyCarriage,
  faBars,
  faBolt,
  faCartShopping,
  faChevronDown,
  faEllipsis,
  faMagnifyingGlass,
  faPerson,
  faPersonDress,
  faPhone,
  faRightFromBracket,
  faSuitcaseMedical,
  faUserPlus,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import {
  faAddressCard,
  faEnvelope,
  faHeart,
  faUser,
} from "@fortawesome/free-regular-svg-icons";
import Link from "next/link";
import freshCartLogo from "../../assets/images/freshcart-logo.svg";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useSelector } from "react-redux";
import { AppState, useAppSelector } from "@/src/store/store";
import useLogout from "@/src/features/auth/hooks/useLogout";

export default function Navbar() {
  const { logout } = useLogout();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const {numOfCartItems} = useAppSelector((state) => state.cart)

  const currentPath = usePathname();

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  const { isAuthenticated } = useSelector(
    (appState: AppState) => appState.auth,
  );

  return (
    <>
      <header>
        <div className="container ">
          {/* { top navbar } */}
          <div className="hidden lg:flex items-center justify-between border-b border-gray-300/30 py-2 text-sm *:text-gray-500">
            <ul className="flex gap-5 items-center *:flex *:gap-2 *:items-center">
              <li className="flex gap-1 items-center text-sm">
                <FontAwesomeIcon className="" icon={faPhone} />
                <a href="tel:+1 (800) 123-4567">+1 (800) 123-4567</a>
              </li>

              <li className="flex gap-1 items-center text-sm">
                <FontAwesomeIcon className="" icon={faEnvelope} />
                <a href="mailto:support@freshcart.com">support@freshcart.com</a>
              </li>
            </ul>

            <ul className="flex gap-4 items-center *:hover:text-primary-600 transition-colors duration-300">
              <li>
                <Link href={"/"} className="flex gap-1 items-center text-sm">
                  Track Order
                </Link>
              </li>

              <li className="flex gap-2 items-center">
                <Link href={"/"} className="flex gap-1 items-center text-sm">
                  About
                </Link>
              </li>

              <li className="flex gap-2 items-center">
                <Link href={"/"} className="flex gap-1 items-center text-sm">
                  Contact
                </Link>
              </li>

              <select className="focus:outline-none">
                <option value="">EGP</option>
                <option value="">SAR</option>
                <option value="">AED</option>
              </select>

              <select className="focus:outline-none">
                <option value="">العربية</option>
                <option value="">English</option>
              </select>
            </ul>
          </div>

          {/* { main navbar } */}
          <nav className="sticky flex justify-between items-center py-6">
            <h1>
              <Link href="/">
                <img src={freshCartLogo.src} alt="fresh cart logo" />
              </Link>
            </h1>

            <search className="relative hidden lg:block ">
              <input
                className="form-control min-w-96 "
                type="text"
                placeholder="Search for products, brands and more..."
              />
              <button
                className="w-9 h-9 bg-primary-600 text-white rounded-full flex justify-center items-center absolute right-1.5 top-1/2 -translate-y-1/2
              hover:bg-primary-700 transition-colors duration-300"
              >
                <FontAwesomeIcon
                  className="text-sm "
                  icon={faMagnifyingGlass}
                />
              </button>
            </search>

            <ul className="hidden lg:flex gap-5 items-center">
              <li>
                <Link
                  href={"/wishlist"}
                  className={`flex flex-col items-center hover:text-primary-600 transition-colors duration-200 space-y-1 text-sm
              ${currentPath === "/wishlist" ? "text-primary-600" : ""}`}
                >
                  <FontAwesomeIcon icon={faHeart} />
                  <span>Wishlist</span>
                </Link>
              </li>

              <li>
                <Link
                  href={"/cart"}
                  className={`flex flex-col items-center hover:text-primary-600 transition-colors duration-200 space-y-1 text-sm
               ${currentPath === "/cart" ? "text-primary-600" : ""}`}
                >
                  <div className="relative">
                    <FontAwesomeIcon icon={faCartShopping} />
                    <span className="absolute top-0 -right-2 -translate-y-1/2 size-5 rounded-full bg-primary-600 text-white text-sm flex justify-center items-center">
                      {numOfCartItems}
                    </span>
                  </div>
                  <span>Cart</span>
                </Link>
              </li>

              <li>
                <Link
                  href={"/account"}
                  className={`flex flex-col items-center hover:text-primary-600 transition-colors duration-200 space-y-1 text-sm
               ${currentPath === "/account" ? "text-primary-600" : ""}`}
                >
                  <FontAwesomeIcon icon={faUser} />
                  <span>Account</span>
                </Link>
              </li>

              {isAuthenticated ? (
                <>
                  {" "}
                  <li>
                    <button
                      className={`flex flex-col items-center hover:text-primary-600 transition-colors duration-200 space-y-1 text-sm`}
                      onClick={logout}
                    >
                      <FontAwesomeIcon icon={faRightFromBracket} />
                      <span>Logout</span>
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link
                      href={"/signup"}
                      className={`flex flex-col items-center hover:text-primary-600 transition-colors duration-200 space-y-1 text-sm`}
                    >
                      <FontAwesomeIcon icon={faUserPlus} />
                      <span>signup</span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      href={"/login"}
                      className={`flex flex-col items-center hover:text-primary-600 transition-colors duration-200 space-y-1 text-sm`}
                    >
                      <FontAwesomeIcon icon={faAddressCard} />
                      <span>Login</span>
                    </Link>
                  </li>
                </>
              )}
            </ul>

            <button
              className="lg:hidden btn bg-primary-600 text-white hover:bg-primary-600/80 transition-colors duration-200"
              onClick={toggleMenu}
            >
              {isMenuOpen ? (
                <FontAwesomeIcon icon={faXmark} />
              ) : (
                <FontAwesomeIcon icon={faBars} />
              )}
            </button>
          </nav>
        </div>

        {/* {category navigation} */}
        <nav className="bg-gray-100 py-2 hidden lg:block">
          <div className="container flex items-center gap-8 ">
            <div className="relative group">
              <button className="btn flex items-center gap-3 bg-primary-600 text-white hover:bg-primary-600/80 transition-colors duration-200 ">
                <FontAwesomeIcon icon={faBars} />
                <span>All Categories</span>
                <FontAwesomeIcon icon={faChevronDown} />
              </button>

              <menu className="bg-white rounded-lg absolute hidden group-hover:block min-w-56">
                <ul className=" *:hover:bg-gray-200 transition-colors duration-200 *:py-2 *:px-2">
                  <li>
                    <Link
                      className="flex gap-2 items-center"
                      href={"categories/mens-fashion"}
                    >
                      <FontAwesomeIcon icon={faPerson} />
                      <span>Men's Fashion</span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="flex gap-2 items-center"
                      href={"categories/womens-fashion"}
                    >
                      <FontAwesomeIcon icon={faPersonDress} />
                      <span>Women's Fashion</span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="flex gap-2 items-center"
                      href={"categories/baby-toys"}
                    >
                      <FontAwesomeIcon icon={faBabyCarriage} />
                      <span>Baby & Toys</span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="flex gap-2 items-center"
                      href={"categories/beauty-health"}
                    >
                      <FontAwesomeIcon icon={faSuitcaseMedical} />
                      <span>Beauty & Health</span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="flex gap-2 items-center"
                      href={"categories/electronics"}
                    >
                      <FontAwesomeIcon icon={faBolt} />
                      <span>Electronics</span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="flex gap-2 items-center"
                      href={"categories/all"}
                    >
                      <FontAwesomeIcon icon={faEllipsis} />
                      <span>View All Categories</span>
                    </Link>
                  </li>
                </ul>
              </menu>
            </div>
            <ul className="flex items-center gap-5">
              <li>
                <Link href={"/"}>Home</Link>
              </li>

              <li>
                <Link href={"/recently-added"}>Recently-Added</Link>
              </li>

              <li>
                <Link href={"/featured-products"}>Featured Products</Link>
              </li>

              <li>
                <Link href={"/offers"}>Offers</Link>
              </li>

              <li>
                <Link href={"/brands"}>Brands</Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* {offCanvas} */}
        {isMenuOpen && (
          <>
            <div
              className=" background bg-black/50 fixed inset-0 z-30 cursor-pointer"
              onClick={toggleMenu}
            ></div>
            <div className=" offcanvas fixed bg-white z-40 top-0 bottom-0 p-5 space-y-5 animate-slide-in">
              <div className="flex items-center justify-between border-b-2 border-gray-300/20 pb-4">
                <img src={freshCartLogo.src} alt="FreshCart Logo" />
                <button className="btn rounded-full" onClick={toggleMenu}>
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>

              <search className="relative ">
                <input
                  className="form-control min-w-60 "
                  type="text"
                  placeholder="Search for products..."
                />
                <FontAwesomeIcon
                  className="icon absolute right-2 top-1/2 -translate-1/2"
                  icon={faMagnifyingGlass}
                />
              </search>

              <div className="">
                <h2 className="text-xl font-bold">Main Menu</h2>
                <ul className="space-y-2 mt-3 *:hover:bg-gray-100 transition-colors duration-200">
                  <li>
                    <Link
                      href={"/wishlist"}
                      className={`p-2 flex gap-2 items-center  transition-colors duration-200
              ${currentPath === "/wishlist" ? "text-primary-600 bg-primary-100" : ""}`}
                    >
                      <FontAwesomeIcon icon={faHeart} />
                      <span className="text-sm">WishList</span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      href={"/cart"}
                      className={`p-2 flex gap-2 items-center  transition-colors duration-200
               ${currentPath === "/cart" ? "text-primary-600 bg-primary-100" : ""}`}
                    >
                      <div className="relative">
                        <FontAwesomeIcon icon={faCartShopping} />
                        <span className="size-5 text-sm text-white bg-primary-600 rounded-full flex justify-center items-center absolute top-0 -right-2 -translate-y-1/2">
                          {numOfCartItems}
                        </span>
                      </div>
                      <span className="text-sm">Cart</span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      href={"/account"}
                      className={`p-2 flex gap-2 items-center  transition-colors duration-200
               ${currentPath === "/account" ? "text-primary-600 bg-primary-100" : ""}`}
                    >
                      <FontAwesomeIcon icon={faUser} />
                      <span className="text-sm">Account</span>
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="border-t-2 border-gray-300/20 pt-3">
                <h2 className="text-xl font-bold">Account</h2>
                <ul className="*:py-2 *:px-2 space-y-2 mt-3 *:hover:bg-gray-100 transition-colors duration-200">
                  {isAuthenticated ? (
                    <>
                      
                      <li>
                        <button className="flex gap-2 items-center  transition-colors duration-200 "
                        onClick={logout}>
                          <FontAwesomeIcon icon={faRightFromBracket} />
                          <span className="text-sm">Logout</span>
                        </button>
                      </li>
                    </>
                  ) : (
                    <>
                      
                      <li>
                        <Link
                          href={"/signup"}
                          className={`p-2 flex gap-2 items-center  transition-colors duration-200
               ${currentPath === "/signup" ? "text-primary-600 bg-primary-100" : ""}`}
                        >
                          <FontAwesomeIcon icon={faUserPlus} />
                          <span className="text-sm">Sign up</span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href={"/login"}
                          className={`p-2 flex gap-2 items-center  transition-colors duration-200
              ${currentPath === "/login" ? "text-primary-600 bg-primary-100" : ""}`}
                        >
                          <FontAwesomeIcon icon={faAddressCard} />
                          <span className="text-sm">Login</span>
                        </Link>
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </>
        )}
      </header>
    </>
  );
}
