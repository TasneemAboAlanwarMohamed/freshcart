
import '../lib/fontawesome'
import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";
import { Exo } from "next/font/google";
import Providers from "../components/providers/Providers";
import { ReactNode } from 'react';
import {verifyToken} from '../features/auth/server/auth.actions'
import { getLoggedUserCart } from '../features/cart/server/cart.actions';
import { CartState } from '../features/cart/store/cart.slice';
import Banners from '../features/home/components/Banners';

const exo = Exo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-exo",
});


let defaultCartState:CartState = {
cartId: null,
numOfCartItems: 0,
products: [],
totalCartPrice: 0,
isLoading: false,
error: null
}


export default async function RootLayout({children}: {children: ReactNode}) {

  const authValues = await verifyToken();

  let cartState = defaultCartState;

  if(authValues.isAuthenticated){
    try {
      const cartResponse = await getLoggedUserCart();
      cartState = {
        cartId: cartResponse.cartId,
        totalCartPrice: cartResponse.data.totalCartPrice,
        products: cartResponse.data.products,
        numOfCartItems: cartResponse.numOfCartItems,
        isLoading: false,
        error: null

      }

    } catch (error) {
      cartState = defaultCartState;
    }
  }

  return (
    <html lang="en">
      <body className={`${exo.className} font-medium`}>
       <Providers preloadedState = {{auth: authValues, cart: cartState}}>
         <Navbar />
        {children}
        <Banners/>
        <Footer />
        
       </Providers>
      </body>
    </html>
  );
}
