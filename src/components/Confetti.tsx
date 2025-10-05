const Confetti = () => {
  const colors = ["hsl(var(--primary))", "hsl(var(--secondary))", "hsl(var(--accent))"];
  
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="absolute w-3 h-3 opacity-80"
          style={{
            left: `${Math.random() * 100}%`,
            top: `-10px`,
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
            animation: `confettiFall ${3 + Math.random() * 2}s linear infinite`,
            animationDelay: `${Math.random() * 3}s`,
            transform: `rotate(${Math.random() * 360}deg)`,
          }}
        />
      ))}
    </div>
  );
};

export default Confetti;
