import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Sparkles from "@/components/Sparkles";
import stickerLaughing from "@/assets/whitefatfat.svg";
import img5 from "@/assets/img5.jpg";
import img6 from "@/assets/img6.jpg";

const Page2 = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 md:p-12 relative overflow-hidden">
      <Sparkles />
      
      <div className="max-w-4xl mx-auto space-y-12 animate-fadeInUp relative z-10">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6">
            Memories That Make Us Smile
          </h1>
          
          <div className="flex justify-center mb-8">
            <img 
              src={stickerLaughing} 
              alt="Laughing" 
              className="w-24 h-24 animate-float"
            />
          </div>
          
          <p className="text-xl md:text-2xl text-foreground leading-relaxed max-w-2xl mx-auto">
            From classroom laughter to shared secrets, from fun adventures to sister-like moments—
            our bond is woven with threads of joy, trust, and endless memories that warm my heart.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 my-12">
            <div className="w-full h-80 bg-muted rounded-2xl shadow-xl overflow-hidden border-4 border-secondary/30">
              <img
                src={img5}
                alt="Memory 1"
                className="w-full h-full object-cover"
                style={{ objectPosition: "center 10%", transform: "scale(0.9)", transformOrigin: "center" }}
                loading="lazy"
              />
            </div>
            <div className="w-full h-80 bg-muted rounded-2xl shadow-xl overflow-hidden border-4 border-secondary/30 flex items-center justify-center">
              <img
                src={img6}
                alt="Memory 2"
                className="w-auto h-full object-cover"
                style={{ transform: "rotate(90deg) scale(1.15)", transformOrigin: "center" }}
                loading="lazy"
              />
            </div>
          </div>
        </div>
        
        <div className="flex justify-center pt-8">
          <Button 
            onClick={() => navigate("/page3")}
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8 py-6 rounded-full shadow-lg"
          >
            Continue <ArrowRight className="ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Page2;
