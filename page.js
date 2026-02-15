"use client";

import { supabase } from "@/lib/supabase";

export default function Login() {

  const loginWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: "http://localhost:3000/home",
      },
    });

    if (error) {
      console.log("Login error:", error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-sky-50 flex items-center justify-center p-6 relative overflow-hidden">
      
      {/* Enhanced Water Bubbles Background Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large Bubbles - Pink and Sky Blue */}
        <div className="bubble bubble-pink bubble-1"></div>
        <div className="bubble bubble-sky bubble-2"></div>
        <div className="bubble bubble-pink bubble-3"></div>
        <div className="bubble bubble-sky bubble-4"></div>
        <div className="bubble bubble-pink bubble-5"></div>
        <div className="bubble bubble-sky bubble-6"></div>
        <div className="bubble bubble-pink bubble-7"></div>
        <div className="bubble bubble-sky bubble-8"></div>
        <div className="bubble bubble-pink bubble-9"></div>
        <div className="bubble bubble-sky bubble-10"></div>
        <div className="bubble bubble-pink bubble-11"></div>
        <div className="bubble bubble-sky bubble-12"></div>
        
        {/* Medium Bubbles */}
        <div className="bubble-medium bubble-pink-med bubble-m1"></div>
        <div className="bubble-medium bubble-sky-med bubble-m2"></div>
        <div className="bubble-medium bubble-pink-med bubble-m3"></div>
        <div className="bubble-medium bubble-sky-med bubble-m4"></div>
        <div className="bubble-medium bubble-pink-med bubble-m5"></div>
        <div className="bubble-medium bubble-sky-med bubble-m6"></div>
        <div className="bubble-medium bubble-pink-med bubble-m7"></div>
        <div className="bubble-medium bubble-sky-med bubble-m8"></div>
        <div className="bubble-medium bubble-pink-med bubble-m9"></div>
        <div className="bubble-medium bubble-sky-med bubble-m10"></div>
        
        {/* Small Bubbles */}
        <div className="bubble-small bubble-pink-sm bubble-s1"></div>
        <div className="bubble-small bubble-sky-sm bubble-s2"></div>
        <div className="bubble-small bubble-pink-sm bubble-s3"></div>
        <div className="bubble-small bubble-sky-sm bubble-s4"></div>
        <div className="bubble-small bubble-pink-sm bubble-s5"></div>
        <div className="bubble-small bubble-sky-sm bubble-s6"></div>
        <div className="bubble-small bubble-pink-sm bubble-s7"></div>
        <div className="bubble-small bubble-sky-sm bubble-s8"></div>
        <div className="bubble-small bubble-pink-sm bubble-s9"></div>
        <div className="bubble-small bubble-sky-sm bubble-s10"></div>
        <div className="bubble-small bubble-pink-sm bubble-s11"></div>
        <div className="bubble-small bubble-sky-sm bubble-s12"></div>
        <div className="bubble-small bubble-pink-sm bubble-s13"></div>
        <div className="bubble-small bubble-sky-sm bubble-s14"></div>
        <div className="bubble-small bubble-pink-sm bubble-s15"></div>
      </div>

      {/* Flowing Water Circles Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="water-circle water-pink water-circle-1"></div>
        <div className="water-circle water-sky water-circle-2"></div>
        <div className="water-circle water-pink water-circle-3"></div>
        <div className="water-circle water-sky water-circle-4"></div>
        <div className="water-circle water-pink water-circle-5"></div>
        <div className="water-circle water-sky water-circle-6"></div>
        <div className="water-circle water-pink water-circle-7"></div>
        <div className="water-circle water-sky water-circle-8"></div>
      </div>

      {/* Gradient Orbs Background */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-gradient-to-br from-pink-200/50 to-pink-100/50 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob"></div>
      <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-gradient-to-br from-sky-200/50 to-sky-100/50 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-1/2 w-[380px] h-[380px] bg-gradient-to-br from-pink-100/50 to-sky-200/50 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob animation-delay-4000"></div>

      {/* Animated Water Waves at Bottom */}
      <div className="absolute bottom-0 left-0 w-full h-48 opacity-20">
        <svg className="absolute bottom-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="url(#gradient1)" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,101.3C1248,85,1344,75,1392,69.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z">
            <animate attributeName="d" dur="8s" repeatCount="indefinite" values="
              M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,101.3C1248,85,1344,75,1392,69.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
              M0,160L48,144C96,128,192,96,288,101.3C384,107,480,149,576,154.7C672,160,768,128,864,112C960,96,1056,96,1152,106.7C1248,117,1344,139,1392,149.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
              M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,101.3C1248,85,1344,75,1392,69.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
          </path>
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{stopColor: '#7dd3fc', stopOpacity: 0.8}} />
              <stop offset="50%" style={{stopColor: '#f9a8d4', stopOpacity: 0.8}} />
              <stop offset="100%" style={{stopColor: '#38bdf8', stopOpacity: 0.8}} />
            </linearGradient>
          </defs>
        </svg>
        <svg className="absolute bottom-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="url(#gradient2)" fillOpacity="1" d="M0,192L48,197.3C96,203,192,213,288,192C384,171,480,117,576,101.3C672,85,768,107,864,128C960,149,1056,171,1152,165.3C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z">
            <animate attributeName="d" dur="12s" repeatCount="indefinite" values="
              M0,192L48,197.3C96,203,192,213,288,192C384,171,480,117,576,101.3C672,85,768,107,864,128C960,149,1056,171,1152,165.3C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
              M0,128L48,138.7C96,149,192,171,288,165.3C384,160,480,128,576,117.3C672,107,768,117,864,138.7C960,160,1056,192,1152,197.3C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
              M0,192L48,197.3C96,203,192,213,288,192C384,171,480,117,576,101.3C672,85,768,107,864,128C960,149,1056,171,1152,165.3C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
          </path>
          <defs>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{stopColor: '#fbcfe8', stopOpacity: 0.7}} />
              <stop offset="50%" style={{stopColor: '#7dd3fc', stopOpacity: 0.7}} />
              <stop offset="100%" style={{stopColor: '#f9a8d4', stopOpacity: 0.7}} />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Medium-Sized Login Card */}
      <div className="relative z-10 w-full max-w-md">
        <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-white/60">
            
          {/* Content Container */}
          <div className="relative z-10">
            {/* Logo Section */}
            <div className="mb-8 flex justify-center">
              <div className="relative group">
                <div className="absolute -inset-3 bg-gradient-to-r from-pink-300 via-sky-300 to-pink-300 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-all duration-500 animate-spin-slow"></div>
                <div className="relative w-24 h-24 bg-gradient-to-br from-pink-100 via-white to-sky-100 rounded-full flex items-center justify-center shadow-xl border-4 border-white/80 backdrop-blur-xl transform group-hover:scale-110 transition-all duration-500">
                  <div className="absolute inset-2 bg-gradient-to-br from-white/60 to-transparent rounded-full animate-shimmer-rotate"></div>
                  <span className="text-6xl filter drop-shadow-xl relative z-10 animate-float">📚</span>
                </div>
              </div>
            </div>

            {/* Title Section */}
            <div className="text-center mb-6">
              <h1 className="text-5xl font-black mb-3 tracking-tight leading-none">
                <span className="inline-block bg-gradient-to-r from-pink-500 via-sky-500 to-pink-500 bg-clip-text text-transparent drop-shadow-lg animate-gradient-shift" style={{fontFamily: "'Poppins', 'Inter', sans-serif"}}>
                  Welcome
                </span>
              </h1>
              
              <h2 className="text-xl font-bold mb-2 tracking-wide" style={{fontFamily: "'Space Grotesk', 'Raleway', sans-serif"}}>
                <span className="bg-gradient-to-r from-pink-400 via-sky-400 to-pink-400 bg-clip-text text-transparent">
                  To Your Bookmark Ocean
                </span>
              </h2>
              
              <p className="text-gray-600 text-sm font-semibold tracking-wide" style={{fontFamily: "'Inter', 'Segoe UI', sans-serif"}}>
                Dive into your saved collection
              </p>
            </div>

            {/* Animated Wave Divider */}
            <div className="flex justify-center my-6">
              <svg width="150" height="20" viewBox="0 0 150 20" className="animate-wave-horizontal">
                <path d="M0,10 Q37.5,3 75,10 T150,10" fill="none" stroke="url(#divider-grad)" strokeWidth="3" strokeLinecap="round">
                  <animate attributeName="d" dur="3s" repeatCount="indefinite" values="
                    M0,10 Q37.5,3 75,10 T150,10;
                    M0,10 Q37.5,17 75,10 T150,10;
                    M0,10 Q37.5,3 75,10 T150,10" />
                </path>
                <defs>
                  <linearGradient id="divider-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{stopColor: '#f9a8d4'}} />
                    <stop offset="50%" style={{stopColor: '#7dd3fc'}} />
                    <stop offset="100%" style={{stopColor: '#f9a8d4'}} />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Google Sign In Button */}
            <div className="relative group mb-6">
              <div className="absolute -inset-1 bg-gradient-to-r from-pink-400 via-sky-400 to-pink-400 rounded-3xl blur-lg opacity-50 group-hover:opacity-75 transition-all duration-500"></div>
              
              <button
                onClick={loginWithGoogle}
                className="relative w-full bg-gradient-to-r from-pink-400 via-sky-400 to-pink-400 hover:from-pink-500 hover:via-sky-500 hover:to-pink-500 text-white py-4 px-8 rounded-3xl font-black text-lg shadow-xl hover:shadow-2xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-4 border-2 border-white/30 overflow-hidden"
                style={{fontFamily: "'Montserrat', 'Poppins', sans-serif"}}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
                
                <div className="relative">
                  <div className="absolute -inset-2 bg-white/30 rounded-full blur-md group-hover:blur-lg transition-all duration-300"></div>
                  <div className="relative w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-6 h-6" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                  </div>
                </div>
                
                <span className="relative z-10 drop-shadow-lg tracking-wide">
                  Sign in with Google
                </span>
              </button>
            </div>

            {/* Security Features */}
            <div className="flex justify-center gap-4 mb-6 flex-wrap">
              <div className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-br from-pink-200 to-sky-200 rounded-full blur-md opacity-0 group-hover:opacity-60 transition-all duration-300"></div>
                <div className="relative flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-md border border-pink-100/50 transform group-hover:scale-105 transition-all duration-300">
                  <span className="text-xl">🔒</span>
                  <span className="text-xs font-bold text-gray-700" style={{fontFamily: "'Inter', sans-serif"}}>SSL Secure</span>
                </div>
              </div>
              
              <div className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-br from-sky-200 to-pink-200 rounded-full blur-md opacity-0 group-hover:opacity-60 transition-all duration-300"></div>
                <div className="relative flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-md border border-sky-100/50 transform group-hover:scale-105 transition-all duration-300">
                  <span className="text-xl">✓</span>
                  <span className="text-xs font-bold text-gray-700" style={{fontFamily: "'Inter', sans-serif"}}>OAuth 2.0</span>
                </div>
              </div>
              
              <div className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-br from-pink-200 to-sky-200 rounded-full blur-md opacity-0 group-hover:opacity-60 transition-all duration-300"></div>
                <div className="relative flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-md border border-pink-100/50 transform group-hover:scale-105 transition-all duration-300">
                  <span className="text-xl">🛡️</span>
                  <span className="text-xs font-bold text-gray-700" style={{fontFamily: "'Inter', sans-serif"}}>Encrypted</span>
                </div>
              </div>
            </div>

            {/* Footer Text */}
            <p className="text-center text-gray-500 text-xs font-semibold tracking-wide" style={{fontFamily: "'Inter', sans-serif"}}>
              Powered by secure Google authentication
            </p>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;900&family=Inter:wght@400;600;700;800&family=Montserrat:wght@700;800;900&family=Space+Grotesk:wght@700&family=Raleway:wght@700&display=swap');
        
        /* Shimmer Rotate */
        @keyframes shimmer-rotate {
          0% {
            transform: rotate(0deg);
            opacity: 0.3;
          }
          50% {
            opacity: 0.6;
          }
          100% {
            transform: rotate(360deg);
            opacity: 0.3;
          }
        }
        .animate-shimmer-rotate {
          animation: shimmer-rotate 4s linear infinite;
        }
        
        /* Gradient Shift */
        @keyframes gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 5s ease infinite;
        }
        
        /* Wave Horizontal */
        @keyframes wave-horizontal {
          0%, 100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(10px);
          }
        }
        .animate-wave-horizontal {
          animation: wave-horizontal 3s ease-in-out infinite;
        }
        
        /* Spin Slow */
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        @keyframes blob {
          0%, 100% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        /* Water Circle Animations */
        .water-circle {
          position: absolute;
          border-radius: 50%;
          animation: water-flow 20s infinite ease-in-out;
        }
        .water-pink {
          background: radial-gradient(circle, rgba(249, 168, 212, 0.3), rgba(252, 231, 243, 0.1));
        }
        .water-sky {
          background: radial-gradient(circle, rgba(125, 211, 252, 0.3), rgba(224, 242, 254, 0.1));
        }
        .water-circle-1 {
          width: 200px;
          height: 200px;
          top: 10%;
          left: 5%;
          animation-delay: 0s;
        }
        .water-circle-2 {
          width: 150px;
          height: 150px;
          top: 30%;
          right: 10%;
          animation-delay: 2.5s;
        }
        .water-circle-3 {
          width: 180px;
          height: 180px;
          bottom: 20%;
          left: 15%;
          animation-delay: 5s;
        }
        .water-circle-4 {
          width: 220px;
          height: 220px;
          top: 50%;
          right: 20%;
          animation-delay: 7.5s;
        }
        .water-circle-5 {
          width: 160px;
          height: 160px;
          top: 70%;
          left: 40%;
          animation-delay: 10s;
        }
        .water-circle-6 {
          width: 190px;
          height: 190px;
          bottom: 10%;
          right: 30%;
          animation-delay: 12.5s;
        }
        .water-circle-7 {
          width: 140px;
          height: 140px;
          top: 25%;
          left: 50%;
          animation-delay: 15s;
        }
        .water-circle-8 {
          width: 170px;
          height: 170px;
          bottom: 40%;
          right: 5%;
          animation-delay: 17.5s;
        }
        @keyframes water-flow {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
          }
          25% {
            transform: translate(30px, -40px) scale(1.1);
            opacity: 0.5;
          }
          50% {
            transform: translate(-20px, 50px) scale(0.9);
            opacity: 0.4;
          }
          75% {
            transform: translate(40px, 20px) scale(1.05);
            opacity: 0.6;
          }
        }
        
        /* Bubble Rising Animations - Pink */
        .bubble {
          position: absolute;
          border-radius: 50%;
          animation: bubble-rise 15s infinite ease-in-out;
        }
        .bubble-pink {
          background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.9), rgba(249, 168, 212, 0.5));
          border: 2px solid rgba(249, 168, 212, 0.4);
          box-shadow: inset 0 0 10px rgba(255, 192, 203, 0.5);
        }
        .bubble-sky {
          background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.9), rgba(125, 211, 252, 0.5));
          border: 2px solid rgba(125, 211, 252, 0.4);
          box-shadow: inset 0 0 10px rgba(135, 206, 235, 0.5);
        }
        .bubble-1 {
          width: 60px;
          height: 60px;
          left: 5%;
          bottom: -80px;
          animation-delay: 0s;
        }
        .bubble-2 {
          width: 50px;
          height: 50px;
          left: 12%;
          bottom: -80px;
          animation-delay: 1.2s;
        }
        .bubble-3 {
          width: 70px;
          height: 70px;
          left: 20%;
          bottom: -80px;
          animation-delay: 2.4s;
        }
        .bubble-4 {
          width: 55px;
          height: 55px;
          left: 30%;
          bottom: -80px;
          animation-delay: 3.6s;
        }
        .bubble-5 {
          width: 65px;
          height: 65px;
          left: 40%;
          bottom: -80px;
          animation-delay: 4.8s;
        }
        .bubble-6 {
          width: 58px;
          height: 58px;
          left: 50%;
          bottom: -80px;
          animation-delay: 6s;
        }
        .bubble-7 {
          width: 62px;
          height: 62px;
          left: 60%;
          bottom: -80px;
          animation-delay: 7.2s;
        }
        .bubble-8 {
          width: 52px;
          height: 52px;
          left: 70%;
          bottom: -80px;
          animation-delay: 8.4s;
        }
        .bubble-9 {
          width: 68px;
          height: 68px;
          left: 78%;
          bottom: -80px;
          animation-delay: 9.6s;
        }
        .bubble-10 {
          width: 56px;
          height: 56px;
          left: 85%;
          bottom: -80px;
          animation-delay: 10.8s;
        }
        .bubble-11 {
          width: 64px;
          height: 64px;
          left: 92%;
          bottom: -80px;
          animation-delay: 12s;
        }
        .bubble-12 {
          width: 54px;
          height: 54px;
          left: 97%;
          bottom: -80px;
          animation-delay: 13.2s;
        }
        
        /* Medium Bubbles */
        .bubble-medium {
          position: absolute;
          border-radius: 50%;
          animation: bubble-rise-medium 18s infinite ease-in-out;
        }
        .bubble-pink-med {
          background: radial-gradient(circle at 35% 35%, rgba(255, 255, 255, 0.8), rgba(249, 168, 212, 0.4));
          border: 1.5px solid rgba(249, 168, 212, 0.3);
          box-shadow: inset 0 0 8px rgba(255, 192, 203, 0.4);
        }
        .bubble-sky-med {
          background: radial-gradient(circle at 35% 35%, rgba(255, 255, 255, 0.8), rgba(125, 211, 252, 0.4));
          border: 1.5px solid rgba(125, 211, 252, 0.3);
          box-shadow: inset 0 0 8px rgba(135, 206, 235, 0.4);
        }
        .bubble-m1 {
          width: 35px;
          height: 35px;
          left: 8%;
          bottom: -60px;
          animation-delay: 0.5s;
        }
        .bubble-m2 {
          width: 30px;
          height: 30px;
          left: 16%;
          bottom: -60px;
          animation-delay: 1.8s;
        }
        .bubble-m3 {
          width: 38px;
          height: 38px;
          left: 25%;
          bottom: -60px;
          animation-delay: 3.1s;
        }
        .bubble-m4 {
          width: 32px;
          height: 32px;
          left: 35%;
          bottom: -60px;
          animation-delay: 4.4s;
        }
        .bubble-m5 {
          width: 36px;
          height: 36px;
          left: 45%;
          bottom: -60px;
          animation-delay: 5.7s;
        }
        .bubble-m6 {
          width: 34px;
          height: 34px;
          left: 55%;
          bottom: -60px;
          animation-delay: 7s;
        }
        .bubble-m7 {
          width: 37px;
          height: 37px;
          left: 65%;
          bottom: -60px;
          animation-delay: 8.3s;
        }
        .bubble-m8 {
          width: 31px;
          height: 31px;
          left: 75%;
          bottom: -60px;
          animation-delay: 9.6s;
        }
        .bubble-m9 {
          width: 33px;
          height: 33px;
          left: 83%;
          bottom: -60px;
          animation-delay: 10.9s;
        }
        .bubble-m10 {
          width: 39px;
          height: 39px;
          left: 91%;
          bottom: -60px;
          animation-delay: 12.2s;
        }
        
        /* Small Bubbles */
        .bubble-small {
          position: absolute;
          border-radius: 50%;
          animation: bubble-rise-fast 12s infinite ease-in-out;
        }
        .bubble-pink-sm {
          background: radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.7), rgba(249, 168, 212, 0.3));
          border: 1px solid rgba(249, 168, 212, 0.25);
          box-shadow: inset 0 0 5px rgba(255, 192, 203, 0.3);
        }
        .bubble-sky-sm {
          background: radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.7), rgba(125, 211, 252, 0.3));
          border: 1px solid rgba(125, 211, 252, 0.25);
          box-shadow: inset 0 0 5px rgba(135, 206, 235, 0.3);
        }
        .bubble-s1 {
          width: 18px;
          height: 18px;
          left: 3%;
          bottom: -40px;
          animation-delay: 0.2s;
        }
        .bubble-s2 {
          width: 20px;
          height: 20px;
          left: 10%;
          bottom: -40px;
          animation-delay: 0.9s;
        }
        .bubble-s3 {
          width: 16px;
          height: 16px;
          left: 18%;
          bottom: -40px;
          animation-delay: 1.6s;
        }
        .bubble-s4 {
          width: 22px;
          height: 22px;
          left: 27%;
          bottom: -40px;
          animation-delay: 2.3s;
        }
        .bubble-s5 {
          width: 19px;
          height: 19px;
          left: 37%;
          bottom: -40px;
          animation-delay: 3s;
        }
        .bubble-s6 {
          width: 17px;
          height: 17px;
          left: 47%;
          bottom: -40px;
          animation-delay: 3.7s;
        }
        .bubble-s7 {
          width: 21px;
          height: 21px;
          left: 57%;
          bottom: -40px;
          animation-delay: 4.4s;
        }
        .bubble-s8 {
          width: 15px;
          height: 15px;
          left: 67%;
          bottom: -40px;
          animation-delay: 5.1s;
        }
        .bubble-s9 {
          width: 23px;
          height: 23px;
          left: 74%;
          bottom: -40px;
          animation-delay: 5.8s;
        }
        .bubble-s10 {
          width: 18px;
          height: 18px;
          left: 81%;
          bottom: -40px;
          animation-delay: 6.5s;
        }
        .bubble-s11 {
          width: 20px;
          height: 20px;
          left: 88%;
          bottom: -40px;
          animation-delay: 7.2s;
        }
        .bubble-s12 {
          width: 16px;
          height: 16px;
          left: 94%;
          bottom: -40px;
          animation-delay: 7.9s;
        }
        .bubble-s13 {
          width: 19px;
          height: 19px;
          left: 6%;
          bottom: -40px;
          animation-delay: 8.6s;
        }
        .bubble-s14 {
          width: 21px;
          height: 21px;
          left: 14%;
          bottom: -40px;
          animation-delay: 9.3s;
        }
        .bubble-s15 {
          width: 17px;
          height: 17px;
          left: 22%;
          bottom: -40px;
          animation-delay: 10s;
        }
        
        @keyframes bubble-rise {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.4;
          }
          100% {
            transform: translateY(-110vh) translateX(60px);
            opacity: 0;
          }
        }
        
        @keyframes bubble-rise-medium {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.7;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(-110vh) translateX(-40px);
            opacity: 0;
          }
        }
        
        @keyframes bubble-rise-fast {
          0% {
            transform: translateY(0) translateX(0) scale(1);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          50% {
            transform: translateY(-55vh) translateX(30px) scale(1.2);
          }
          90% {
            opacity: 0.2;
          }
          100% {
            transform: translateY(-110vh) translateX(20px) scale(0.8);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}