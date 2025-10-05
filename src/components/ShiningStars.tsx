const ShiningStars = () => {
  // Bright, shimmering stars layer
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {[...Array(60)].map((_, i) => {
        const size = 1 + Math.random() * 3;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const delay = Math.random() * 4;
        const duration = 1.5 + Math.random() * 3;
        const glow = 6 + Math.random() * 10;
        return (
          <div
            key={`shining-${i}`}
            className="absolute rounded-full bg-white"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: `${size}px`,
              height: `${size}px`,
              boxShadow: `0 0 ${glow}px rgba(255,255,255,0.85)`,
              opacity: 0.85,
              animation: `shimmer ${duration}s ease-in-out ${delay}s infinite`,
            }}
          />
        );
      })}
      <style>{`
        @keyframes shimmer {
          0% { transform: scale(0.8); opacity: 0.6 }
          50% { transform: scale(1.25); opacity: 1 }
          100% { transform: scale(0.8); opacity: 0.6 }
        }
      `}</style>
    </div>
  );
};

export default ShiningStars;
