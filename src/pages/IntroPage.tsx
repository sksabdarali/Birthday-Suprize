import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sparkles from "@/components/Sparkles";
import stickerWaiting from "@/assets/whitefatfat.svg";

const IntroPage = () => {
  const [countdown, setCountdown] = useState(60);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate("/page1");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <Sparkles />
      
      <div className="text-center space-y-8 animate-fadeInUp relative z-10">
        <img 
          src={stickerWaiting} 
          alt="Waiting" 
          className="w-32 h-32 mx-auto animate-float"
        />
        
        <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground">
          Your Surprise Unlocks In...
        </h1>
        
        <div className="text-8xl md:text-9xl font-bold text-accent drop-shadow-lg">
          {countdown}
        </div>
        
        <p className="text-xl md:text-2xl text-muted-foreground">
          Get ready for something special! ✨
        </p>
      </div>
    </div>
  );
};

export default IntroPage;
