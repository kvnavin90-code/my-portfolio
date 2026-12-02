"use client";
import Lottie from "lottie-react";
import con from "@/animations/support.json";

export default function ConAni() {
  return (
    <Lottie
      animationData={con}
      loop={true}
      style={{ width: "100%", height: "auto" }}
    />
  );
}