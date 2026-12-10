import React from 'react';
import {Html5Audio, Sequence, staticFile} from 'remotion';
import {FPS} from './theme';

// Shape written by voice/tts.py (Hindi) and voice/tts_pa.py (Punjabi).
export type AudioMeta = {
  voice: string;
  dir: string;
  ext?: string;
  durations: Record<string, number>;
  cues: Record<string, number[]>;
};

export const sec = (s: number) => Math.round(s * FPS);

const LEAD = 8; // frames before the voice starts (scene fade-in)
const TAIL = sec(0.55); // breath after each line

// Scene lengths follow the voice: each scene lasts as long as its line.
export const makeTiming = (audio: AudioMeta, minimums: Record<string, number> = {}) => {
  const len = (id: string) => Math.max(minimums[id] ?? 0, LEAD + sec(audio.durations[id]) + TAIL);
  const durations = Object.fromEntries(Object.keys(audio.durations).map((id) => [id, len(id)]));
  const total = Object.values(durations).reduce((a, b) => a + b, 0);
  // Frame (within its scene) at which sentence i of a line starts being spoken.
  const cue = (id: string, i: number) => LEAD + sec(audio.cues[id][i]);
  const spoken = (id: string) => sec(audio.durations[id]);
  const Voice: React.FC<{id: string}> = ({id}) => (
    <Sequence from={LEAD} layout="none">
      <Html5Audio src={staticFile(`${audio.dir}/${id}.${audio.ext ?? 'mp3'}`)} />
    </Sequence>
  );
  return {d: durations, total, cue, spoken, Voice};
};
