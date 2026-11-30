import React from "react";
import { Composition } from "remotion";
import { MG42Video } from "./videos/mg42/Video";
import CH from "./videos/mg42/chapters.json";
const DUR = (CH as unknown as { duration: number }).duration;
export const Root: React.FC = () => (
  <Composition id="MG42" component={MG42Video} width={1080} height={1920}
    fps={30} durationInFrames={Math.ceil(DUR * 30)} />
);
