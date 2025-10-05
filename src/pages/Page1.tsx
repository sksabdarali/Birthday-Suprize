import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Sparkles from "@/components/Sparkles";
import stickerHappy from "@/assets/whitefatfat.svg";
import img1 from "@/assets/img1.jpg";

const Page1 = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 md:p-12 relative overflow-hidden">
      <Sparkles />
      
      <div className="max-w-4xl mx-auto space-y-12 animate-fadeInUp relative z-10">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6">
            You're So Special!
          </h1>
          
          <div className="flex justify-center mb-8">
            <img 
              src={stickerHappy} 
              alt="Happy" 
              className="w-24 h-24 animate-float"
            />
          </div>
          
          <p className="text-xl md:text-2xl text-foreground leading-relaxed max-w-2xl mx-auto">
            Your caring heart, charming personality, and musical spirit make you truly one of a kind.
            Every moment with you feels like a gift wrapped in warmth and laughter.
          </p>
          
          <div className="my-12 p-8 bg-card rounded-2xl shadow-xl border-2 border-accent/30">
            <blockquote className="text-2xl md:text-3xl italic text-secondary-foreground font-light">
              "You make ordinary moments shine with your warmth and laughter."
            </blockquote>
          </div>
          
          <div className="flex justify-center my-8">
            <div className="w-64 h-64 bg-muted rounded-2xl shadow-xl overflow-hidden border-4 border-primary/30">
              <img src={img1} alt="Her" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
        
        <div className="flex justify-center pt-8">
          <Button 
            onClick={() => navigate("/page2")}
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8 py-6 rounded-full shadow-lg"
          >
            Continue <ArrowRight className="ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Page1;
