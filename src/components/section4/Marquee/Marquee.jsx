import React from "react";
import Marquee from "react-fast-marquee";

const clientIcons = [
  "/icon/client1.png",
  "/icon/client2.png",
  "/icon/client3.png",
  "/icon/client4.png",
  "/icon/client5.png",
];

const marqueeMaskStyle = {
  WebkitMaskImage:
    "linear-gradient(to right, rgba(0,0,0,0.5) 0%, rgba(0,0,0,1) 20%, rgba(0,0,0,1) 80%, rgba(0,0,0,0.5) 100%)",
  maskImage:
    "linear-gradient(to right, rgba(0,0,0,0.5) 0%, rgba(0,0,0,1) 20%, rgba(0,0,0,1) 80%, rgba(0,0,0,0.5) 100%)",
  overflow: "hidden",
};

const MarqueeComponent = () => (
  <div style={marqueeMaskStyle}>
    <Marquee speed={50} gradient={false}>
      {clientIcons.map((icon, idx) => (
        <img
          key={idx}
          src={icon}
          alt={`Client ${idx + 1}`}
          style={{ height: 60, margin: "0 70px" }}
        />
      ))}
    </Marquee>
  </div>
);

export default MarqueeComponent;

