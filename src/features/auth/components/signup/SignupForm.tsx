"use client";
import { faFacebook, faGoogle } from "@fortawesome/free-brands-svg-icons";
import { faSpinner, faUserPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupFormValues, signupSchema } from "../../schemas/signup.schema";
import signupAction from "../../server/signup.actions";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function signupForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<signupFormValues>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
      terms: false,
    },

    // resolver: zodResolver(signupSchema),

    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit: SubmitHandler<signupFormValues> = async (values) => {
    try {
      const response = await signupAction(values);
      console.log({response});
      if (response?.success) {
        toast.success(response.message);
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      } else {
        if (response?.errors) {
          Object.keys(response.errors).forEach((key) => {
            setError(key as keyof signupFormValues, {
              message: response.errors[key],
            });
          });
        }
      }
    } catch (error) {}
  };
  return (
    <>
      <div className="bg-white p-10 rounded-lg shadow-md space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-semibold">Create Your Account</h2>
          <p className="mt-1">Start your fresh journey with us today</p>
        </div>

        <div className="flex *:w-full *:justify-center *:items-center gap-2 *:inline-flex *:gap-2 *:hover:bg-gray-100 ">
          <button className="btn bg-transparent border border-gray-300   ">
            <FontAwesomeIcon className="text-red-500" icon={faGoogle} />
            <span>Google</span>
          </button>

          <button className="btn bg-transparent border border-gray-300  ">
            <FontAwesomeIcon className="text-blue-600" icon={faFacebook} />
            <span>Facebook</span>
          </button>
        </div>

        <div className="relative w-full h-0.5 bg-gray-300/30">
          <span className="absolute left-1/2 -translate-1/2 top-1/2 bg-white p-3">
            or
          </span>
        </div>

        <form className="space-y-7" onSubmit={handleSubmit(onSubmit)}>
          <div className="name flex flex-col gap-1">
            <label htmlFor="name">Name*</label>
            <input
              className="form-control"
              type="text"
              id="name"
              placeholder="Ali"
              {...register("name")}
            />
            {errors.name && (
              <p className="text-red-500 mt-0.5">{errors.name.message}</p>
            )}
          </div>

          <div className="email flex flex-col gap-1">
            <label htmlFor="email">Email*</label>
            <input
              className="form-control"
              type="email"
              id="email"
              placeholder="Ali@example.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-red-500 mt-0.5">{errors.email.message}</p>
            )}
          </div>

          <div className="password flex flex-col gap-1">
            <label htmlFor="password">Password*</label>
            <input
              className="form-control"
              type="password"
              id="password"
              placeholder="Create a strong password"
              {...register("password")}
            />

            <div className="password-strength flex items-center gap-2">
              <div className="bar w-full overflow-hidden h-1 bg-gray-200 rounded-full ">
                <div className="progress w-1/4 bg-red-500 h-full"></div>
              </div>
              <span>Weak</span>
            </div>

            {errors.password ? (
              <p className="text-red-500 mt-0.5">{errors.password.message}</p>
            ) : (
              <p className="text-sm -mt-2">
                Must be at least 8 characters with numbers and symbols
              </p>
            )}
          </div>

          <div className="confirmPassword flex flex-col gap-1">
            <label htmlFor="confirmPassword">Confirm Password*</label>
            <input
              className="form-control"
              type="password"
              id="confirmPassword"
              placeholder="Confirm your password"
              {...register("rePassword")}
            />
            {errors.rePassword && (
              <p className="text-red-500 mt-0.5">{errors.rePassword.message}</p>
            )}
          </div>

          <div className="phone flex flex-col gap-1">
            <label htmlFor="phone">Phone Number*</label>
            <input
              className="form-control"
              type="tel"
              id="phone"
              placeholder="+1 234 567 8900"
              {...register("phone")}
            />
            {errors.phone && (
              <p className="text-red-500 mt-0.5">{errors.phone.message}</p>
            )}
          </div>

          <div>
            <div className="terms flex items-center gap-2">
              <input
                type="checkbox"
                className="accent-primary-600 size-4"
                id="terms"
                {...register("terms")}
              />

              <label htmlFor="terms">
                I agree to the{" "}
                <Link
                  href={"/terms-of-service"}
                  className="text-primary-600 hover:underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href={"/privacy-policy"}
                  className="text-primary-600 hover:underline"
                >
                  Privacy Policy
                </Link>{" "}
                *
              </label>
            </div>
            {errors.terms && (
              <p className="text-red-500 mt-0.5">{errors.terms.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn bg-primary-600 text-white flex gap-2 items-center w-full justify-center hover:bg-primary-700
            cursor-pointer disabled:cursor-not-allowed disabled:bg-primary-400
          "
          >
           {isSubmitting ? <>
            <FontAwesomeIcon icon={faSpinner} spin />
            <span>Creating an Account</span>
           </> :
            <>
             <FontAwesomeIcon icon={faUserPlus} />
            <span>Create My Account</span>
            </>}
          </button>

          <p className="text-center pt-8 border-t border-gray-200">
            Already have an account?{" "}
            <Link href="/login" className="text-primary-600 hover:underline">
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </>
  );
}
