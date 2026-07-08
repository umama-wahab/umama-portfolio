"use client";

export default function BackgroundOrbs() {
  return (
    <>
      <div className="orb" style={{ width: "500px", height: "500px", background: "#D4AF37", top: "-150px", right: "-100px", animationDelay: "0s" }} />
      <div className="orb" style={{ width: "400px", height: "400px", background: "#8B6914", bottom: "20%", left: "-120px", animationDelay: "4s", animationDuration: "16s" }} />
      <div className="orb" style={{ width: "300px", height: "300px", background: "#D4AF37", top: "55%", right: "25%", animationDelay: "7s", animationDuration: "11s" }} />
    </>
  );
}
