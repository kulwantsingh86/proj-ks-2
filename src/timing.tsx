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
  // Sentence cue i of a line. If the TTS service returned fewer sentence boundaries than the script has
  // (seen with some languages), estimate the missing cue between the last known one and the line's end.
  const cue = (id: string, i: number) => {
    const list = audio.cues[id] ?? [];
    if (Number.isFinite(list[i])) return LEAD + sec(list[i]);
    const lastIdx = list.length - 1;
    const last = lastIdx >= 0 ? list[lastIdx] : 0;
    const dur = audio.durations[id] ?? last + 1;
    const steps = i - lastIdx;
    return LEAD + sec(last + ((dur - last) * steps) / (steps + 1));
  };
  const spoken = (id: string) => sec(audio.durations[id]);
  const Voice: React.FC<{id: string}> = ({id}) => (
    <Sequence from={LEAD} layout="none">
      <Html5Audio src={staticFile(`${audio.dir}/${id}.${audio.ext ?? 'mp3'}`)} />
    </Sequence>
  );
  return {d: durations, total, cue, spoken, Voice};
};
