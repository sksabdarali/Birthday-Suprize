import cakeImg from "@/assets/cake.jpg";

const BirthdayCake = () => {
  return (
    <div className="relative w-64 md:w-80 lg:w-96 mx-auto mb-8 z-20">
      {/* Using mix-blend-mode to visually remove white backgrounds on JPG; for true transparency supply a PNG with alpha */}
      <img
        src={cakeImg}
        alt="Cake"
        className="w-full h-auto rounded-xl drop-shadow-2xl animate-fadeInUp"
        style={{
          mixBlendMode: "multiply",
          backgroundColor: "transparent",
        }}
      />
    </div>
  );
};

export default BirthdayCake;
            <stop offset="0%" stopColor="#e6d7ff" stopOpacity="0.95" />
