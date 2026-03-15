import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import LoginScreen from '../../../../assets/images/loginImage.png';
import { faClock, faShieldHalved, faTruck } from '@fortawesome/free-solid-svg-icons';

export default function LoginHero() {
  return <>

     <div className="hero space-y-6 text-center hidden lg:block pt-20">
        <img className='w-full h-96 object-cover rounded-2xl shadow-lg' src={LoginScreen.src} alt="" />

        <h2 className='text-3xl font-bold text-gray-800'>FreshCart - Your One-Stop Shop for Fresh Products</h2>

        <p className='text-lg text-gray-600'>Join thousands of happy customers who trust FreshCart for their daily grocery needs</p>

        <ul className='flex space-x-8 *:flex *:gap-2 *:items-center *:text-sm justify-center text-gray-500'> 
            <li>
                <FontAwesomeIcon className='text-primary-600'  icon={faTruck} />
                <span >Free Delivery</span>
            </li>

            <li>
               <FontAwesomeIcon className='text-primary-600'  icon={faShieldHalved} />
                <span >Secure Payment</span>
            </li>

            <li>
                <FontAwesomeIcon  className='text-primary-600' icon={faClock} />
                <span >24/7 Support</span>
            </li>
        </ul>
     </div>
  
      
  </>
}
