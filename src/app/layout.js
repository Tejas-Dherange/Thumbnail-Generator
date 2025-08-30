import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { Sparkles } from "lucide-react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ThumbnailAI - Create Stunning Thumbnails in Seconds",
  description: "AI-powered thumbnail generator for content creators. Create professional thumbnails that boost engagement and click-through rates.",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider organizationId={null}>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <header className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                {/* Logo */}
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-2 rounded-lg shadow-lg">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                    ThumbnailAI
                  </span>
                </div>
                
                {/* Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                  <a href="#features" className="text-gray-300 hover:text-purple-400 transition-colors">Features</a>
                  <a href="#pricing" className="text-gray-300 hover:text-purple-400 transition-colors">Pricing</a>
                  <a href="#about" className="text-gray-300 hover:text-purple-400 transition-colors">About</a>
                </nav>
                
                {/* Auth Buttons */}
                <div className="flex items-center gap-4">
                  <SignedOut>
                    <SignInButton>
                      <button className="text-gray-300 hover:text-white transition-colors font-medium">
                        Sign In
                      </button>
                    </SignInButton>
                    <SignUpButton>
                      <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg font-medium text-sm px-4 py-2 transition-all duration-300 shadow-lg hover:shadow-purple-500/25">
                        Get Started
                      </button>
                    </SignUpButton>
                  </SignedOut>
                  <SignedIn>
                    <UserButton 
                      appearance={{
                        elements: {
                          avatarBox: "w-8 h-8"
                        }
                      }}
                    />
                  </SignedIn>
                </div>
              </div>
            </div>
          </header>
          
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
