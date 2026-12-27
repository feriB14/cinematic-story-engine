import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {drift} from '../engine/timing';

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const movement = drift(frame, 900, 0, -100);

  return (
    <AbsoluteFill style={{
      overflow: 'hidden',
      background: 'linear-gradient(155deg,#222b3b 0%,#121827 48%,#080b12 100%)',
    }}>
      <div style={{
        position: 'absolute',
        width: 1050,
        height: 1050,
        borderRadius: '50%',
        left: -430 + movement,
        top: 220,
        background: 'radial-gradient(circle,rgba(211,157,109,.22),transparent 68%)',
      }}/>

      <div style={{
        position: 'absolute',
        width: 950,
        height: 950,
        borderRadius: '50%',
        right: -470 - movement * 0.4,
        bottom: 100,
        background: 'radial-gradient(circle,rgba(90,119,163,.18),transparent 70%)',
      }}/>

      <div style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.10,
        backgroundImage: 'radial-gradient(#fff 0.7px,transparent 0.7px)',
        backgroundSize: '8px 8px',
      }}/>

      <div style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 650,
        background: 'linear-gradient(0deg,rgba(0,0,0,.62),transparent)',
      }}/>
    </AbsoluteFill>
  );
};
