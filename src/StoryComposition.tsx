import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
} from 'remotion';

import project from '../projects/story.json';
import {Background} from './components/Background';
import {Character} from './components/Character';
import {HandwritingCaption} from './components/HandwritingCaption';

export const StoryComposition: React.FC = () => {
  const frame = useCurrentFrame();

  const cameraScale = interpolate(frame, [0, 900], [1.035, 1], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const characterOpacity = interpolate(
    frame,
    [0, 38, 850, 900],
    [0, 1, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    },
  );

  const captionOpacity = interpolate(
    frame,
    [75, 115, 850, 900],
    [0, 1, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: project.theme.background,
        color: project.theme.text,
        overflow: 'hidden',
      }}
    >
      <Background/>

      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale})`,
          transformOrigin: '50% 50%',
        }}
      >
        {/* Karakter berada di area atas-tengah, tidak menutupi caption. */}
        <div
          style={{
            position: 'absolute',
            top: 35,
            left: 0,
            right: 0,
            height: 970,
            opacity: characterOpacity,
          }}
        >
          <div
            style={{
              position: 'absolute',
              width: 560,
              height: 1008,
              left: '50%',
              bottom: 0,
              transform: 'translateX(-50%)',
            }}
          >
            <Character/>
          </div>
        </div>

        {/* Caption tulisan tangan */}
        <div
          style={{
            position: 'absolute',
            top: 1050,
            left: 85,
            right: 85,
            opacity: captionOpacity,
          }}
        >
          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 23,
              letterSpacing: 7,
              textAlign: 'center',
              color: project.theme.accent,
              marginBottom: 45,
            }}
          >
            SEBUAH RENUNGAN
          </div>

          <HandwritingCaption text={project.caption}/>
        </div>
      </AbsoluteFill>

      <div
        style={{
          position: 'absolute',
          bottom: 75,
          left: 0,
          right: 0,
          textAlign: 'center',
          color: 'rgba(245,238,228,.48)',
          fontSize: 17,
          letterSpacing: 5,
        }}
      >
        PERENUNGAN • 2026
      </div>
    </AbsoluteFill>
  );
};
