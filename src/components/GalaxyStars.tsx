const GalaxyStars = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Large stars */}
      {[...Array(30)].map((_, i) => (
        <div
          key={`star-${i}`}
          className="absolute rounded-full bg-white animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
            boxShadow: `0 0 ${4 + Math.random() * 6}px rgba(255, 255, 255, 0.8)`,
          }}
        />
      ))}
      
      {/* Twinkling small stars */}
      {[...Array(50)].map((_, i) => (
        <div
          key={`twinkle-${i}`}
          className="absolute rounded-full bg-white animate-sparkle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: '1px',
            height: '1px',
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${1.5 + Math.random() * 2}s`,
          }}
        />
      ))}
      
      {/* Floating stars with movement */}
      {[...Array(15)].map((_, i) => (
        <div
          key={`float-${i}`}
          className="absolute animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${4 + Math.random() * 3}s`,
          }}
        >
          <div
            className="w-3 h-3 text-yellow-200"
            style={{
              filter: 'drop-shadow(0 0 4px rgba(255, 215, 0, 0.8))',
            }}
          >
            ✨
          </div>
        </div>
      ))}
    </div>
  );
};

export default GalaxyStars;
