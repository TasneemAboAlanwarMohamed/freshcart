import LoginForm from "../components/login/loginForm";
import LoginHero from "../components/login/loginHero";


export default function LoginScreen() {
  return (
   <>
   <main className="py-12 px-18">
    <div className="container grid lg:grid-cols-2 lg:gap-12">
        <LoginHero/>
        <LoginForm/>
    </div>
   </main>
   </>
  )
}
