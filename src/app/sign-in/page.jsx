import { SignIn } from "@clerk/nextjs";
import { Sparkles } from "lucide-react";

const GOLD="oklch(0.879 0.169 91.605)";const DEEP="oklch(0.681 0.162 75.834)";const DARK="#0a0805";const SURF="oklch(0.205 0 0)";

export default function SignInPage() {
  return(
    <div className="min-h-screen flex items-center justify-center px-4" style={{background:DARK}}>
      {/* Ambient orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="size-96 blur-[120px] animate-pulse rounded-full absolute -right-32 -top-32" style={{background:`${GOLD}/15`}}/>
        <div className="size-80 blur-[120px] animate-pulse rounded-full absolute -left-32 bottom-0"  style={{background:`${DEEP}/10`}}/>
      </div>

      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="grid size-12 rounded-2xl justify-items-center items-center shadow-xl"
              style={{background:`linear-gradient(135deg,${GOLD},${DEEP})`,boxShadow:`0 16px 32px ${GOLD}/30`}}>
              <Sparkles className="size-6" style={{color:DARK}}/>
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2 text-transparent bg-clip-text"
            style={{backgroundImage:`linear-gradient(to right,${GOLD},${DEEP})`}}>
            Welcome Back
          </h1>
          <p style={{color:"#a1a1a1"}}>Sign in to access your thumbnail dashboard</p>
        </div>

        <div className="rounded-2xl p-8 border backdrop-blur"
          style={{background:`${SURF}/70`,borderColor:`${GOLD}/15`}}>
          <SignIn
            appearance={{elements:{
              formButtonPrimary:`linear-gradient(to right,${GOLD},${DEEP})`,
              card:"bg-transparent shadow-none",
              headerTitle:"text-white",
              headerSubtitle:"text-gray-400",
              socialButtonsBlockButton:"border-[oklch(0.35_0_0)] bg-[oklch(0.18_0_0)] text-white hover:bg-[oklch(0.25_0_0)]",
              formFieldInput:"bg-[oklch(0.18_0_0)] border-[oklch(0.35_0_0)] text-white",
              formFieldLabel:"text-gray-300",
              identityPreviewText:"text-gray-300",
              formButtonReset:"text-gray-400 hover:text-white",
            }}}
            redirectUrl="/dashboard"
            signUpUrl="/sign-up"
          />
        </div>
      </div>
    </div>
  );
}
