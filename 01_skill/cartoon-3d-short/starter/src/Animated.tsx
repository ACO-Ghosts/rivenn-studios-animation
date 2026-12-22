import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { BridgeShort } from "./videos/bridge/Bridge";

// The real BridgeShort animation (three.js world + animated 2D character cards),
// with the original march score and SFX bed and no voiceover.
export const BridgeAnimated: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#07101F" }}>
    <BridgeShort />
    <Audio src={staticFile("audio/bridge-full-nonarration.wav")} />
  </AbsoluteFill>
);
