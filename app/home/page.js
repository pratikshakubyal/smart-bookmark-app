"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [user, setUser] = useState(null);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [bookmarks, setBookmarks] = useState([]);
  const [showSparkles, setShowSparkles] = useState(false);
  const [showWaterDrop, setShowWaterDrop] = useState(false);

useEffect(() => {
  let channel;

  const getSession = async () => {
    const { data } = await supabase.auth.getSession();
    const currentUser = data.session?.user;
    setUser(currentUser);

    if (currentUser) {
      fetchBookmarks(currentUser.id);

      // realtime updates across tabs
      channel = supabase
        .channel("realtime-bookmarks")
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "bookmarks",
            filter: `user_id=eq.${currentUser.id}`,
          },
          () => {
            fetchBookmarks(currentUser.id);
          }
        )
        .subscribe();
    }
  };

  getSession();

  return () => {
    if (channel) supabase.removeChannel(channel);
  };
}, []);
  const fetchBookmarks = async (userId) => {
    const { data } = await supabase
      .from("bookmarks")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    setBookmarks(data || []);
  };

  const addBookmark = async () => {
    if (!title || !url) return;

    // Trigger sparkles and water drop animation
    setShowSparkles(true);
    setShowWaterDrop(true);
    setTimeout(() => {
      setShowSparkles(false);
      setShowWaterDrop(false);
    }, 2000);

    await supabase.from("bookmarks").insert([
      {
        title,
        url,
        user_id: user.id,
      },
    ]);

    setTitle("");
    setUrl("");
    fetchBookmarks(user.id);
  };

  const deleteBookmark = async (id) => {
    await supabase.from("bookmarks").delete().eq("id", id);
    fetchBookmarks(user.id);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-sky-200 via-cyan-100 to-blue-200">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-sky-400 border-t-cyan-500 rounded-full animate-spin shadow-xl"></div>
          <p className="mt-6 text-xl font-black text-sky-700 animate-pulse drop-shadow-lg">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-pink-50 flex flex-col items-center p-6 relative overflow-hidden">
      {/* Advanced Water-Type Background Animations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Flowing Water Circles */}
        <div className="water-circle water-circle-1"></div>
        <div className="water-circle water-circle-2"></div>
        <div className="water-circle water-circle-3"></div>
        <div className="water-circle water-circle-4"></div>
        <div className="water-circle water-circle-5"></div>
        <div className="water-circle water-circle-6"></div>
        
        {/* Bubbles Rising */}
        <div className="bubble bubble-1"></div>
        <div className="bubble bubble-2"></div>
        <div className="bubble bubble-3"></div>
        <div className="bubble bubble-4"></div>
        <div className="bubble bubble-5"></div>
        <div className="bubble bubble-6"></div>
        <div className="bubble bubble-7"></div>
        <div className="bubble bubble-8"></div>
      </div>

      {/* Enhanced Gradient Orbs with Light Colors */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-sky-200/60 to-blue-100/60 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-gradient-to-br from-pink-200/60 to-rose-100/60 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-1/2 w-[480px] h-[480px] bg-gradient-to-br from-blue-100/60 to-sky-200/60 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
      <div className="absolute top-1/2 left-1/4 w-[350px] h-[350px] bg-gradient-to-br from-pink-100/60 to-pink-200/60 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-6000"></div>

      {/* Water Ripple Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="ripple-container">
          <div className="ripple ripple-1"></div>
          <div className="ripple ripple-2"></div>
          <div className="ripple ripple-3"></div>
          <div className="ripple ripple-4"></div>
          <div className="ripple ripple-5"></div>
          <div className="ripple ripple-6"></div>
        </div>
      </div>
      
      {/* Floating Book Icons with Light Colors */}
      <div className="absolute top-20 left-10 text-4xl opacity-10 animate-float-slow">📖</div>
      <div className="absolute top-40 right-20 text-3xl opacity-10 animate-float-medium">📚</div>
      <div className="absolute bottom-32 left-32 text-5xl opacity-10 animate-float-fast">📕</div>
      <div className="absolute top-60 right-40 text-2xl opacity-10 animate-float-slow">📗</div>
      <div className="absolute bottom-40 right-60 text-4xl opacity-10 animate-float-medium">📘</div>
      
      {/* Floating Decorative Elements */}
      <div className="absolute top-32 left-40 text-pink-200 opacity-20 animate-float-slow">💕</div>
      <div className="absolute bottom-48 right-32 text-sky-200 opacity-20 animate-float-medium">⭐</div>
      <div className="absolute top-80 right-80 text-pink-100 opacity-20 animate-float-fast">✨</div>
      <div className="absolute top-1/4 right-1/3 text-sky-100 opacity-15 animate-float-slow">💧</div>
      <div className="absolute bottom-1/3 left-1/4 text-blue-100 opacity-15 animate-float-medium">🌊</div>
      
      {/* Enhanced Animated Water Waves with Light Colors */}
      <div className="absolute bottom-0 left-0 w-full h-56 opacity-25">
        <svg className="absolute bottom-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="url(#gradient1)" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,101.3C1248,85,1344,75,1392,69.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z">
            <animate attributeName="d" dur="8s" repeatCount="indefinite" values="
              M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,101.3C1248,85,1344,75,1392,69.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
              M0,160L48,144C96,128,192,96,288,101.3C384,107,480,149,576,154.7C672,160,768,128,864,112C960,96,1056,96,1152,106.7C1248,117,1344,139,1392,149.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
              M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,101.3C1248,85,1344,75,1392,69.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
          </path>
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{stopColor: '#bae6fd', stopOpacity: 0.8}} />
              <stop offset="50%" style={{stopColor: '#7dd3fc', stopOpacity: 0.8}} />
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
              <stop offset="50%" style={{stopColor: '#f9a8d4', stopOpacity: 0.7}} />
              <stop offset="100%" style={{stopColor: '#f472b6', stopOpacity: 0.7}} />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Water Drop Animation on Bookmark Add */}
      {showWaterDrop && (
        <div className="absolute inset-0 pointer-events-none z-50">
          <div className="water-drop-container">
            <div className="water-drop" style={{top: '30%', left: '50%'}}></div>
            <div className="water-splash" style={{top: '30%', left: '50%'}}></div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        
        /* Water Circle Animations */
        .water-circle {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(186, 230, 253, 0.3), rgba(125, 211, 252, 0.1));
          animation: water-flow 20s infinite ease-in-out;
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
          animation-delay: 3s;
        }
        .water-circle-3 {
          width: 180px;
          height: 180px;
          bottom: 20%;
          left: 15%;
          animation-delay: 6s;
        }
        .water-circle-4 {
          width: 220px;
          height: 220px;
          top: 50%;
          left: 50%;
          animation-delay: 9s;
        }
        .water-circle-5 {
          width: 160px;
          height: 160px;
          bottom: 30%;
          right: 20%;
          animation-delay: 12s;
        }
        .water-circle-6 {
          width: 190px;
          height: 190px;
          top: 70%;
          right: 40%;
          animation-delay: 15s;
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
        
        /* Bubble Rising Animations */
        .bubble {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.8), rgba(186, 230, 253, 0.4));
          border: 1px solid rgba(125, 211, 252, 0.3);
          animation: bubble-rise 15s infinite ease-in-out;
        }
        .bubble-1 {
          width: 40px;
          height: 40px;
          left: 10%;
          bottom: -50px;
          animation-delay: 0s;
        }
        .bubble-2 {
          width: 30px;
          height: 30px;
          left: 25%;
          bottom: -50px;
          animation-delay: 2s;
        }
        .bubble-3 {
          width: 50px;
          height: 50px;
          left: 45%;
          bottom: -50px;
          animation-delay: 4s;
        }
        .bubble-4 {
          width: 35px;
          height: 35px;
          left: 65%;
          bottom: -50px;
          animation-delay: 6s;
        }
        .bubble-5 {
          width: 45px;
          height: 45px;
          left: 80%;
          bottom: -50px;
          animation-delay: 8s;
        }
        .bubble-6 {
          width: 25px;
          height: 25px;
          left: 15%;
          bottom: -50px;
          animation-delay: 10s;
        }
        .bubble-7 {
          width: 38px;
          height: 38px;
          left: 55%;
          bottom: -50px;
          animation-delay: 12s;
        }
        .bubble-8 {
          width: 42px;
          height: 42px;
          left: 75%;
          bottom: -50px;
          animation-delay: 14s;
        }
        @keyframes bubble-rise {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(-100vh) translateX(50px);
            opacity: 0;
          }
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
        .animation-delay-6000 {
          animation-delay: 6s;
        }
        .animation-delay-8000 {
          animation-delay: 8s;
        }
        @keyframes gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient-shift 3s ease infinite;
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
        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-30px) translateX(20px) rotate(5deg);
          }
        }
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
        @keyframes float-medium {
          0%, 100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) translateX(-15px) rotate(-5deg);
          }
        }
        .animate-float-medium {
          animation: float-medium 6s ease-in-out infinite;
        }
        @keyframes float-fast {
          0%, 100% {
            transform: translateY(0px) translateX(0px) scale(1) rotate(0deg);
          }
          50% {
            transform: translateY(-25px) translateX(10px) scale(1.2) rotate(10deg);
          }
        }
        .animate-float-fast {
          animation: float-fast 4s ease-in-out infinite;
        }
        @keyframes wave {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-wave {
          animation: wave 10s linear infinite;
        }
        .animate-wave-slow {
          animation: wave 15s linear infinite;
        }
        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
          background: linear-gradient(to right, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%);
          background-size: 1000px 100%;
        }
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(244, 114, 182, 0.3), 0 0 40px rgba(125, 211, 252, 0.3);
          }
          50% {
            box-shadow: 0 0 40px rgba(244, 114, 182, 0.5), 0 0 60px rgba(125, 211, 252, 0.5);
          }
        }
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        
        /* Water Ripple Effects */
        .ripple-container {
          position: absolute;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }
        .ripple {
          position: absolute;
          border-radius: 50%;
          border: 2px solid;
          opacity: 0;
          animation: ripple-animation 6s infinite ease-out;
        }
        .ripple-1 {
          top: 20%;
          left: 20%;
          width: 300px;
          height: 300px;
          border-color: rgba(244, 114, 182, 0.3);
          animation-delay: 0s;
        }
        .ripple-2 {
          top: 50%;
          left: 60%;
          width: 400px;
          height: 400px;
          border-color: rgba(125, 211, 252, 0.3);
          animation-delay: 1.2s;
        }
        .ripple-3 {
          top: 70%;
          left: 30%;
          width: 350px;
          height: 350px;
          border-color: rgba(192, 132, 252, 0.3);
          animation-delay: 2.4s;
        }
        .ripple-4 {
          top: 30%;
          left: 70%;
          width: 250px;
          height: 250px;
          border-color: rgba(251, 207, 232, 0.4);
          animation-delay: 3.6s;
        }
        .ripple-6 {
          top: 40%;
          left: 80%;
          width: 280px;
          height: 280px;
          border-color: rgba(125, 211, 252, 0.35);
          animation-delay: 6s;
        }
        @keyframes ripple-animation {
          0% {
            transform: scale(0);
            opacity: 1;
          }
          100% {
            transform: scale(3);
            opacity: 0;
          }
        }
        
        /* Water Drop and Splash Animation */
        .water-drop-container {
          position: relative;
          width: 100%;
          height: 100%;
        }
        .water-drop {
          position: absolute;
          width: 20px;
          height: 20px;
          background: radial-gradient(circle, rgba(56, 189, 248, 0.9), rgba(14, 165, 233, 0.7));
          border-radius: 50%;
          transform: translate(-50%, -100%);
          animation: water-drop-fall 0.8s ease-in forwards;
        }
        @keyframes water-drop-fall {
          0% {
            transform: translate(-50%, -100%) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, 200px) scale(0.3);
            opacity: 0.5;
          }
        }
        .water-splash {
          position: absolute;
          transform: translate(-50%, -50%);
          animation: water-splash-expand 1.5s ease-out forwards;
          animation-delay: 0.8s;
        }
        .water-splash::before,
        .water-splash::after {
          content: '';
          position: absolute;
          border: 3px solid rgba(56, 189, 248, 0.6);
          border-radius: 50%;
          animation: splash-ripple 1.5s ease-out forwards;
        }
        .water-splash::before {
          width: 0;
          height: 0;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
        }
        .water-splash::after {
          width: 0;
          height: 0;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          animation-delay: 0.3s;
        }
        @keyframes splash-ripple {
          0% {
            width: 0;
            height: 0;
            opacity: 1;
          }
          100% {
            width: 300px;
            height: 300px;
            opacity: 0;
          }
        }
        @keyframes water-splash-expand {
          0% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }
        
        /* Sparkle Effect */
        @keyframes sparkle {
          0%, 100% {
            opacity: 0;
            transform: scale(0) rotate(0deg);
          }
          50% {
            opacity: 1;
            transform: scale(1) rotate(180deg);
          }
        }
        .sparkle {
          position: absolute;
          pointer-events: none;
          animation: sparkle 1s ease-out forwards;
        }
        .sparkle::before {
          content: '✨';
          font-size: 24px;
        }
      `}} />

      <div className="w-full max-w-3xl relative z-10">
        {/* Header Card */}
        <div className="bg-white shadow-2xl rounded-[2.5rem] p-10 mb-8 border-[6px] border-transparent bg-clip-padding relative overflow-hidden transform hover:scale-[1.02] transition-all duration-300">
          {/* Light Gradient Border Effect */}
          <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-r from-pink-300 via-white to-sky-300 opacity-100"></div>
          <div className="absolute inset-[6px] rounded-[2.2rem] bg-white"></div>
          
          {/* Decorative Light Background Patterns */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-sky-100 to-transparent rounded-bl-[4rem] opacity-60"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-pink-100 to-transparent rounded-tr-[4rem] opacity-60"></div>
          
          {/* Content */}
          <div className="relative z-10 flex justify-between items-center">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 bg-gradient-to-br from-sky-300 to-sky-400 rounded-3xl flex items-center justify-center shadow-xl animate-float-slow">
                <span className="text-5xl filter drop-shadow-lg">📚</span>
              </div>
              <div>
                <h1 className="text-6xl font-black bg-gradient-to-r from-pink-400 via-purple-300 to-sky-400 bg-clip-text text-transparent mb-2 tracking-tight">
                  My Bookmarks
                </h1>
                <p className="text-gray-600 font-bold text-xl">
                  Welcome back, <span className="text-transparent bg-gradient-to-r from-pink-400 to-sky-400 bg-clip-text font-black">{user.email}</span>
                </p>
              </div>
            </div>
            
            {/* Modern Soft Button */}
            <button
              onClick={handleLogout}
              className="group relative px-10 py-5 bg-gradient-to-r from-pink-300 to-sky-300 text-gray-800 font-black text-lg rounded-3xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10 drop-shadow">Logout</span>
              <div className="absolute inset-0 bg-gradient-to-r from-sky-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-white/30 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
          </div>
        </div>

        {/* Add Bookmark Card */}
        <div className="bg-white shadow-2xl rounded-[2.5rem] p-10 mb-8 border-[6px] border-transparent bg-clip-padding relative overflow-hidden transform hover:scale-[1.01] transition-all duration-300">
          {/* Light Gradient Border */}
          <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-r from-sky-300 via-purple-200 to-pink-300 opacity-100"></div>
          <div className="absolute inset-[6px] rounded-[2.2rem] bg-white"></div>
          
          {/* Soft Decorative Corners */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-pink-100 to-transparent rounded-bl-[4rem] opacity-70"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-sky-100 to-transparent rounded-tr-[4rem] opacity-70"></div>
          
          {/* Content */}
          <div className="relative z-10">
            <div className="flex items-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-300 to-pink-400 rounded-3xl flex items-center justify-center shadow-lg mr-5">
                <span className="text-4xl filter drop-shadow">📖</span>
              </div>
              <div className="flex-1">
                <h3 className="text-4xl font-black text-gray-800 tracking-tight">
                  Add New Bookmark
                </h3>
                <div className="h-1.5 w-32 bg-gradient-to-r from-pink-300 via-purple-200 to-sky-300 rounded-full mt-3"></div>
              </div>
            </div>

            <div className="space-y-6">
              {/* Title Input with Light Pink */}
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-pink-200 to-pink-300 rounded-3xl blur-sm opacity-40 group-hover:opacity-60 transition duration-300"></div>
                <input
                  className="relative w-full border-4 border-pink-200 bg-gradient-to-r from-pink-50 to-white p-6 rounded-3xl focus:outline-none focus:border-pink-300 focus:ring-4 focus:ring-pink-100 focus:bg-white transition-all duration-300 font-bold text-gray-700 placeholder-pink-300 text-xl shadow-lg"
                  placeholder="📝 Enter bookmark title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              {/* URL Input with Light Sky Blue */}
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-sky-200 to-sky-300 rounded-3xl blur-sm opacity-40 group-hover:opacity-60 transition duration-300"></div>
                <input
                  className="relative w-full border-4 border-sky-200 bg-gradient-to-r from-sky-50 to-white p-6 rounded-3xl focus:outline-none focus:border-sky-300 focus:ring-4 focus:ring-sky-100 focus:bg-white transition-all duration-300 font-bold text-gray-700 placeholder-sky-300 text-xl shadow-lg"
                  placeholder="🔗 Enter URL"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                />
              </div>

              {/* Gradient Button with Glass Effect */}
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-pink-300 via-purple-300 to-sky-300 rounded-3xl blur-md opacity-60 group-hover:opacity-90 transition duration-300 animate-pulse"></div>
                <button
                  onClick={addBookmark}
                  className="relative w-full bg-gradient-to-r from-pink-300 via-purple-200 to-sky-300 text-gray-800 py-6 rounded-3xl font-black text-2xl shadow-2xl transform hover:scale-[1.03] transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center drop-shadow-lg">
                    <span className="mr-3 text-3xl">✨</span>
                    Add Bookmark
                    <span className="ml-3 text-3xl">✨</span>
                  </span>
                  <div className="absolute inset-0 bg-white/40 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                  {showSparkles && (
                    <>
                      <div className="sparkle" style={{top: '10%', left: '10%'}}></div>
                      <div className="sparkle" style={{top: '20%', right: '15%'}}></div>
                      <div className="sparkle" style={{bottom: '15%', left: '20%'}}></div>
                      <div className="sparkle" style={{bottom: '10%', right: '10%'}}></div>
                      <div className="sparkle" style={{top: '50%', left: '50%'}}></div>
                      <div className="sparkle" style={{top: '30%', left: '70%'}}></div>
                      <div className="sparkle" style={{bottom: '30%', right: '70%'}}></div>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bookmarks List */}
        <div className="bg-white shadow-2xl rounded-[2.5rem] p-10 border-[6px] border-transparent bg-clip-padding relative overflow-hidden">
          {/* Light Gradient Border */}
          <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-r from-pink-300 via-purple-200 to-sky-300 opacity-100"></div>
          <div className="absolute inset-[6px] rounded-[2.2rem] bg-white"></div>
          
          {/* Soft Decorative Elements */}
          <div className="absolute top-0 left-0 w-48 h-48 bg-gradient-to-br from-sky-100 to-transparent rounded-br-[5rem] opacity-50"></div>
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-gradient-to-tl from-pink-100 to-transparent rounded-tl-[5rem] opacity-50"></div>
          
          {/* Content */}
          <div className="relative z-10">
            <div className="flex items-center mb-8 pb-5 border-b-3 border-gray-50">
              <div className="w-16 h-16 bg-gradient-to-br from-sky-300 to-sky-400 rounded-3xl flex items-center justify-center shadow-lg mr-5">
                <span className="text-4xl filter drop-shadow">📚</span>
              </div>
              <div className="flex-1">
                <h3 className="text-4xl font-black text-gray-800 tracking-tight">
                  Your Collection
                </h3>
                <div className="h-1.5 w-40 bg-gradient-to-r from-sky-300 via-purple-200 to-pink-300 rounded-full mt-3"></div>
              </div>
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-pink-200 via-purple-200 to-sky-200 rounded-full blur-sm opacity-60"></div>
                <span className="relative bg-white px-6 py-4 rounded-full text-lg font-black text-gray-700 shadow-lg border-3 border-gray-100">
                  📊 {bookmarks.length} {bookmarks.length === 1 ? 'Bookmark' : 'Bookmarks'}
                </span>
              </div>
            </div>

            {bookmarks.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-40 h-40 mx-auto mb-8 bg-gradient-to-br from-pink-100 via-purple-50 to-sky-100 rounded-[3rem] flex items-center justify-center shadow-2xl">
                  <span className="text-7xl filter drop-shadow-xl animate-bounce">📚</span>
                </div>
                <p className="text-gray-500 text-2xl font-bold">No bookmarks yet. Start adding some!</p>
              </div>
            ) : (
              <div className="grid gap-6">
                {bookmarks.map((bookmark, index) => (
                  <div
                    key={bookmark.id}
                    className="group relative bg-gradient-to-r from-pink-50/50 via-white to-sky-50/50 p-7 rounded-3xl shadow-lg hover:shadow-2xl transform hover:scale-[1.02] transition-all duration-300 border-3 border-gray-100 hover:border-purple-200"
                  >
                    {/* Soft Glow on Hover */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-pink-200 via-purple-200 to-sky-200 rounded-3xl blur opacity-0 group-hover:opacity-40 transition duration-300"></div>
                    
                    {/* Soft Color Accent Bar */}
                    <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-pink-300 via-purple-200 to-sky-300 rounded-l-3xl"></div>
                    
                    <div className="relative flex justify-between items-center">
                      <a
                        href={bookmark.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center group/link ml-4"
                      >
                        <div className="relative">
                          <div className="absolute -inset-2 bg-gradient-to-br from-pink-200 via-purple-200 to-sky-200 rounded-2xl blur-sm opacity-50 group-hover/link:opacity-75 transition duration-300"></div>
                          <div className="relative w-16 h-16 bg-gradient-to-br from-pink-300 via-purple-300 to-sky-300 rounded-2xl flex items-center justify-center shadow-xl transform group-hover/link:rotate-12 group-hover/link:scale-110 transition-all duration-300">
                            <span className="text-3xl drop-shadow-lg">📖</span>
                          </div>
                        </div>
                        
                        <div className="flex-1 ml-6">
                          <p className="text-gray-800 font-black text-2xl group-hover/link:text-transparent group-hover/link:bg-gradient-to-r group-hover/link:from-pink-400 group-hover/link:via-purple-400 group-hover/link:to-sky-400 group-hover/link:bg-clip-text transition-all duration-300">
                            {bookmark.title}
                          </p>
                          <p className="text-gray-500 text-lg font-semibold truncate mt-2">
                            {bookmark.url}
                          </p>
                        </div>
                      </a>
                      
                      <div className="relative">
                        <div className="absolute -inset-2 bg-gradient-to-r from-red-200 to-rose-300 rounded-full blur-sm opacity-50 group-hover:opacity-75 transition duration-300"></div>
                        <button
                          onClick={() => deleteBookmark(bookmark.id)}
                          className="relative px-7 py-4 bg-gradient-to-r from-red-300 to-rose-400 text-gray-800 font-black rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300"
                        >
                          <span className="flex items-center drop-shadow">
                            <span className="mr-2 text-xl">🗑️</span>
                            Delete
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center relative z-10">
        <p className="text-base font-bold text-sky-700 drop-shadow">Made with <span className="text-pink-600 animate-pulse text-xl">❤️</span> for bookmark lovers</p>
      </div>
    </div>
  );
}