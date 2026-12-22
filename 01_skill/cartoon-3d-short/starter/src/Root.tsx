import { Composition } from "remotion";
import { BridgeShort, BRIDGE_FRAMES } from "./videos/bridge/Bridge";
import { BridgeAnimated } from "./Animated";

// The starter ships the two compositions the crew needs to see first:
// BridgeShort  = the bare real animation (add your own audio wrapper if needed)
// BridgeAnimated = BridgeShort + the no-narration score bed (the current delivery pattern)
export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="BridgeShort"
      component={BridgeShort}
      durationInFrames={BRIDGE_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="BridgeAnimated"
      component={BridgeAnimated}
      durationInFrames={BRIDGE_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);
