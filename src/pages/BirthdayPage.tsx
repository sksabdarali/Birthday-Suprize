import ShiningStars from "@/components/ShiningStars";
import GalaxyStars from "@/components/GalaxyStars";
import BirthdayCake from "@/components/BirthdayCake";
import stickerCelebrate from "@/assets/sticker-celebrate.png";
import bgA from "@/assets/universe.jpg";
import bgB from "@/assets/universe1.jpg";
import BackgroundSwitcher from "@/components/BackgroundSwitcher";
import { Heart, Music, Sparkles as SparklesIcon } from "lucide-react";

const BirthdayPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 md:p-12 relative overflow-hidden">
      {/* background layers (crossfade every 15s) */}
  <BackgroundSwitcher bgA={bgA} bgB={bgB} />
  <div className="absolute inset-0 z-0" />
      {/* Universe background effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent" />
      
  <ShiningStars />
  <GalaxyStars />
      
  <div className="max-w-4xl mx-auto text-center space-y-8 animate-fadeInUp relative z-20">
        <h1 className="text-5xl md:text-7xl font-bold mb-8 animate-pulse" style={{
          background: 'linear-gradient(to right, #ffd700, #ffed4e, #ffd700)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.6))',
        }}>
          🎉 Happy Birthday [Vinaya Lakshmi]! 🎉
        </h1>
        
        <BirthdayCake />
        
        <div className="flex justify-center items-center gap-4 my-6">
          <img 
            src={stickerCelebrate} 
            alt="Celebrate" 
            className="w-20 h-20 animate-float"
          />
        </div>
        
        <div className="bg-black/50 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl border-2 border-yellow-400/30 my-8">
          <p className="text-2xl md:text-3xl text-yellow-100 leading-relaxed font-light italic mb-4" style={{
            textShadow: '0 0 10px rgba(255, 215, 0, 0.3)',
          }}>
            "May your life shine as bright as these stars,
          </p>
          <p className="text-2xl md:text-3xl text-yellow-100 leading-relaxed font-light italic mb-4" style={{
            textShadow: '0 0 10px rgba(255, 215, 0, 0.3)',
          }}>
            and may your heart glow as warmly as this light.
          </p>
          <p className="text-2xl md:text-3xl text-yellow-100 leading-relaxed font-light italic" style={{
            textShadow: '0 0 10px rgba(255, 215, 0, 0.3)',
          }}>
            You are truly loved and cherished."
          </p>
        </div>
        
        <div className="flex justify-center gap-6 mt-8">
          <Heart className="w-12 h-12 text-pink-300 animate-float" style={{ animationDelay: "0.2s" }} />
          <Music className="w-12 h-12 text-purple-300 animate-float" style={{ animationDelay: "0.4s" }} />
          <SparklesIcon className="w-12 h-12 text-yellow-300 animate-float" style={{ animationDelay: "0.6s" }} />
        </div>
        
        <div className="mt-12 flex flex-wrap justify-center gap-4 text-5xl">
          🎈 🎁 🎊 ✨ 🌟 💝 🎵
        </div>
      </div>
    </div>
  );
};

export default BirthdayPage;
