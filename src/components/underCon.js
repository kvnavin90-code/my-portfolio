"use client";
import Lottie from "lottie-react";
import underCons from "@/animations/under.json";

export default function UnderAni() {
  return (
    
    <Lottie
      animationData={underCons}
      loop={true}
      style={{ width: "100%", height: "auto" }}
    />


  );
}