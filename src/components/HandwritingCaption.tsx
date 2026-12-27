import React from 'react';
import {staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';

export const HandwritingCaption: React.FC<{text: string}> = ({text}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [115, 570], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  return (
    <div style={{
      width: '100%',
      textAlign: 'center',
      overflow: 'hidden',
    }}>
      <style>{`
        @font-face {
          font-family: 'CaveatLocal';
          src: url('${staticFile('fonts/Caveat[wght].ttf')}') format('truetype');
          font-weight: 400 700;
          font-style: normal;
        }
      `}</style>
      <div style={{
        fontFamily: 'CaveatLocal, cursive',
        fontWeight: 600,
        fontSize: 83,
        lineHeight: 1.08,
        color: '#f5eee4',
        whiteSpace: 'normal',
        overflowWrap: 'break-word',
        clipPath: `inset(0 ${(1 - progress) * 100}% 0 0)`,
        transform: `translateY(${(1 - progress) * 18}px)`,
        textShadow: '0 3px 18px rgba(0,0,0,.4)',
      }}>
        {text}
      </div>
    </div>
  );
};
