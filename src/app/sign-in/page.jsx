import { SignIn } from '@clerk/nextjs';

export default function SignInPage() {
  return (
    <div className="min-h-screen mt-16 bg-gray-900 flex items-center justify-center">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-400">
            Sign in to access your thumbnail generator dashboard
          </p>
        </div>
        
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700">
          <SignIn 
            appearance={{
              elements: {
                formButtonPrimary: 
                  "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white",
                card: "bg-transparent shadow-none",
                headerTitle: "text-white",
                headerSubtitle: "text-gray-400",
                socialButtonsBlockButton: 
                  "bg-gray-700 border-gray-600 text-white hover:bg-gray-600",
                formFieldInput: 
                  "bg-gray-700 border-gray-600 text-white",
                formFieldLabel: "text-gray-300",
                identityPreviewText: "text-gray-300",
                formButtonReset: "text-gray-400 hover:text-white"
              }
            }}
            redirectUrl="/dashboard"
            signUpUrl="/sign-up"
          />
        </div>
      </div>
    </div>
  );
}
