// Compositions for the "ज़मीन का इतिहास" history series (16:9). Entry: src/history/index.ts
import React from 'react';
import {Composition} from 'remotion';
import {EP1Pilot, FPS, ep1PilotDuration} from './EP1Pilot';

export const HistRoot: React.FC = () => (
  <>
    <Composition id="EP1-Pilot" component={EP1Pilot} durationInFrames={ep1PilotDuration} fps={FPS} width={1920} height={1080} />
  </>
);
