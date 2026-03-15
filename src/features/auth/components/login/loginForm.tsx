'use client';
import { faFacebook, faGoogle } from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelope,
  faEye,
  faLock,
  faSpinner,
  faStar,
  faTachometerFast,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import { loginFormValues, loginSchema } from "../../schemas/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import loginActions from "../../server/login.actions";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { setToken } from "../../server/auth.actions";
import { setAuthInfo } from "../../store/auth.slice";
import { useDispatch } from "react-redux";


export default function LoginForm() {

    const router = useRouter();

    const dispatch = useDispatch();

    const {register, 
           handleSubmit,
           setError,
           formState:{errors, isSubmitting}} = useForm<loginFormValues>({
         defaultValues: {
            email: '',
            password: '',
            rememberMe: false
         },

         resolver: zodResolver(loginSchema),

         mode: 'onSubmit',

         reValidateMode: 'onChange'
    });

    const onSubmit:SubmitHandler<loginFormValues> = async (values) => {
        try {
            
            const response = await loginActions(values);

            if(response?.success){

                await setToken(response.data.token, values.rememberMe);

                dispatch(
                  setAuthInfo({isAuthenticated: true, userInfo: response.data.user})
                );

                toast.success(response.message);

                setTimeout( () => {
                    router.push('/')
                },3000)


            }

            if(response?.errors){
                  Object.keys(response.errors).forEach((key) => {
                      setError(key as keyof loginFormValues, {message: response.errors[key]})
                  })
            }
        } catch (error) {
            
        }
    }

  return (
    <>
      
        <div className="bg-white p-10 rounded-lg shadow-md space-y-8">
          <div className="text-center">
            <p className="text-3xl font-bold mb-4 text-gray-800">
              <span className="text-primary-600">Fresh</span>Cart
            </p>
            <h2 className="text-2xl font-bold mb-2 text-gray-800">
              Welcome Back!
            </h2>
            <p className="text-gray-600">
              Sign in to continue your fresh shopping experience
            </p>
          </div>

          <div className=" space-y-3 *:w-full *:justify-center *:items-center  *:inline-flex *:gap-2 *:hover:bg-primary-50 *:hover:border-primary-300 transition-all duration-200">
            <button className="btn bg-transparent border-2 border-gray-200 px-4 py-3 rounded-xl   ">
              <FontAwesomeIcon className="text-red-500" icon={faGoogle} />
              <span>Continue with Google</span>
            </button>

            <button className="btn bg-transparent border-2 border-gray-200 px-4 py-3 rounded-xl  ">
              <FontAwesomeIcon className="text-blue-600" icon={faFacebook} />
              <span>Continue with Facebook</span>
            </button>
          </div>

          <div className="relative w-full h-0.5 bg-gray-300/30">
            <span className="absolute left-1/2 -translate-1/2 top-1/2 bg-white p-3 text-gray-500 font-medium text-sm">
              OR CONTINUE WITH EMAIL
            </span>
          </div>

          <form className="space-y-7" onSubmit={handleSubmit(onSubmit)}>
            <div className="email flex flex-col gap-1">
              <label className="text-sm font-semibold" htmlFor="email">
                Email Address
              </label>
              <div className="relative">
                <input
                  className="form-control focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all w-full pl-12"
                  type="email"
                  id="email"
                  placeholder="Enter Your Email"
                  {... register('email')}
                />

                <FontAwesomeIcon className="text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" icon={faEnvelope} />
              </div>
              {errors.email && <p className="text-red-500 text-sm mt-1">
                *{errors.email.message}
                </p>}
            </div>

            <div className="password flex flex-col gap-1">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold" htmlFor="password">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-primary-600 hover:text-primary-700 text-sm"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <input
                  className="form-control focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all w-full pl-12"
                  type="password"
                  id="password"
                  placeholder="Enter Your Password"
                  {... register('password')}
                />
                <FontAwesomeIcon className="text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" icon={faLock} />

                <button className="absolute right-4 top-1/2 -translate-y-1/2">
                  <FontAwesomeIcon className="text-gray-400" icon={faEye} />
                </button>
              </div>
               {errors.password && <p className="text-red-500 text-sm mt-1">
                *{errors.password.message}
                </p>}
            </div>

            <div>
              <div className="terms flex items-center gap-2">
                <input
                  type="checkbox"
                  className="accent-primary-600 size-4"
                  id="terms"
                    {... register('rememberMe')}
                />

                <label htmlFor="terms">Keep me signed in</label>
              </div>
            </div>

            <button
            disabled={isSubmitting}
              type="submit"
              className="btn bg-primary-600 text-white flex gap-2 items-center w-full justify-center hover:bg-primary-700
            cursor-pointer disabled:cursor-not-allowed disabled:bg-primary-400
          "
            >
              {isSubmitting ? <>
              <FontAwesomeIcon icon={faSpinner} spin className="me-2" /> Signing In </> : 
              <>
              Sign In
              </>}
            </button>

            <p className="text-center pt-8 border-t border-gray-100">
              New to FreshCart?{" "}
              <Link
                href="/login"
                className="text-primary-600 hover:text-primary-700 font-semibold"
              >
                Create an account
              </Link>
            </p>

            <ul className="flex items-center justify-center space-x-6 text-xs text-gray-500 *:flex *:gap-1 *:items-center">
              <li>
                <FontAwesomeIcon icon={faLock} />
                <span>SSL Secured</span>
              </li>

              <li>
                <FontAwesomeIcon icon={faUsers} />
                <span>50K+ Users</span>
              </li>

              <li>
                <FontAwesomeIcon icon={faStar} />
                <span>4.9 Rating</span>
              </li>
            </ul>
          </form>
        </div>
      </>
    
  );
}
