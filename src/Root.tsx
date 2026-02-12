import React from 'react';
import { Composition } from 'remotion';
import { FPS, WIDTH, HEIGHT } from './lib/constants';

import { Demo1_HeroLaunch } from './demos/Demo1_HeroLaunch';
import { Demo2_SwapFlow } from './demos/Demo2_SwapFlow';
import { Demo3_StatsCounter } from './demos/Demo3_StatsCounter';
import { Demo4_FeatureShowcase } from './demos/Demo4_FeatureShowcase';
import { Demo5_PerpsTrading } from './demos/Demo5_PerpsTrading';
import { Demo6_JupUSD } from './demos/Demo6_JupUSD';
import { Demo7_Ecosystem } from './demos/Demo7_Ecosystem';
import { Demo8_SolanaSpeed } from './demos/Demo8_SolanaSpeed';
import { Demo9_Jupnet } from './demos/Demo9_Jupnet';
import { Demo10_CTA } from './demos/Demo10_CTA';

const DURATION = 8 * FPS; // 8 seconds each

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Demo1-HeroLaunch"
        component={Demo1_HeroLaunch}
        durationInFrames={DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Demo2-SwapFlow"
        component={Demo2_SwapFlow}
        durationInFrames={DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Demo3-StatsCounter"
        component={Demo3_StatsCounter}
        durationInFrames={DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Demo4-FeatureShowcase"
        component={Demo4_FeatureShowcase}
        durationInFrames={DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Demo5-PerpsTrading"
        component={Demo5_PerpsTrading}
        durationInFrames={DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Demo6-JupUSD"
        component={Demo6_JupUSD}
        durationInFrames={DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Demo7-Ecosystem"
        component={Demo7_Ecosystem}
        durationInFrames={DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Demo8-SolanaSpeed"
        component={Demo8_SolanaSpeed}
        durationInFrames={DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Demo9-Jupnet"
        component={Demo9_Jupnet}
        durationInFrames={DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Demo10-CTA"
        component={Demo10_CTA}
        durationInFrames={DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
