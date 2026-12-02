"use client";
import Lottie from "lottie-react";
import about from "@/animations/about.json";

export default function AboutAni() {
  return (
    <Lottie
      animationData={about}
      loop={true}
      style={{ width: "100%", height: "auto" }}
    />
  );
}