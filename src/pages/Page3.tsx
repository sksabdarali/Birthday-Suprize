import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Sparkles from "@/components/Sparkles";
import stickerHappy from "@/assets/whitefatfat.svg";
import img2 from "@/assets/img2.jpg";
import img3 from "@/assets/img3.jpg";
import img4 from "@/assets/img4.jpg";

const Page3 = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 md:p-12 relative overflow-hidden">
      <Sparkles />
      
      <div className="max-w-5xl mx-auto space-y-12 animate-fadeInUp relative z-10">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6">
            Keep Shining, Melody of Life! 🎵
          </h1>
          
          <div className="flex justify-center mb-8">
            <img 
              src={stickerHappy} 
              alt="Musical" 
              className="w-24 h-24 animate-float"
              style={{ animation: "float 2s ease-in-out infinite" }}
            />
          </div>
          
          <p className="text-xl md:text-2xl text-foreground leading-relaxed max-w-2xl mx-auto">
            Your love for music lights up every room you enter. Whether you're lost in the devotional 
            melodies of <span className="text-accent font-semibold">Garuda Gamana Tava</span> during free time,
            or humming to your favorite tunes, you bring harmony, rhythm, and beauty to all our lives. 
            Like the notes of your favorite song, you inspire everyone around you. Never stop singing your unique melody!
          </p>
          
          <div className="my-12 p-8 bg-card rounded-2xl shadow-xl border-2 border-accent/30">
            <blockquote className="text-2xl md:text-3xl italic text-secondary-foreground font-light">
              "Like your favorite song, your presence brings harmony to life."
            </blockquote>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 my-12">
            <div className="w-full h-72 bg-muted rounded-2xl shadow-xl overflow-hidden border-4 border-accent/30">
              <img src={img2} alt="Memory A" className="w-full h-full object-cover" />
            </div>
            <div className="w-full h-72 bg-muted rounded-2xl shadow-xl overflow-hidden border-4 border-accent/30">
              <img src={img3} alt="Memory B" className="w-full h-full object-cover" />
            </div>
            <div className="w-full h-72 bg-muted rounded-2xl shadow-xl overflow-hidden border-4 border-accent/30">
              <img src={img4} alt="Memory C" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
        
        <div className="flex justify-center pt-8">
          <Button 
            onClick={() => navigate("/birthday")}
            className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 rounded-full shadow-lg"
          >
            The Big Moment <ArrowRight className="ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Page3;
