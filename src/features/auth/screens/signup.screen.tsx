import SignupHero from "../components/signup/SignupHero";
import SignupForm from "../components/signup/SignupForm";

export default function SignupScreen() {
  return (
    <>
    <main className="py-12 px-18">
        <div className="container  grid lg:grid-cols-2 lg:gap-12">
            <SignupHero/>
            <SignupForm/>
        </div>
    </main>
    </>
  )
}
