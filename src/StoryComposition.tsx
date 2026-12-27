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

  const cameraScale = interpolate(frame, [0, 900], [1.055, 1], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const characterOpacity = interpolate(frame, [0, 55, 830, 900], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const captionOpacity = interpolate(frame, [75, 110, 850, 900], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{
      backgroundColor: project.theme.background,
      color: project.theme.text,
      overflow: 'hidden',
    }}>
      <Background/>

      <AbsoluteFill style={{
        transform: `scale(${cameraScale})`,
        transformOrigin: '50% 50%',
      }}>
        <div style={{
          position: 'absolute',
          top: 105,
          left: 65,
          right: 65,
          height: 875,
          opacity: characterOpacity,
        }}>
          <div style={{
            position: 'absolute',
            width: 570,
            height: 820,
            left: '50%',
            bottom: 0,
            transform: 'translateX(-50%)',
          }}>
            <Character/>
          </div>
        </div>

        <div style={{
          position: 'absolute',
          top: 1050,
          left: 85,
          right: 85,
          opacity: captionOpacity,
        }}>
          <div style={{
            fontFamily: 'Georgia,serif',
            fontSize: 25,
            letterSpacing: 8,
            textAlign: 'center',
            color: project.theme.accent,
            marginBottom: 52,
          }}>
            SEBUAH RENUNGAN
          </div>

          <HandwritingCaption text={project.caption}/>
        </div>
      </AbsoluteFill>

      <div style={{
        position: 'absolute',
        bottom: 90,
        left: 0,
        right: 0,
        textAlign: 'center',
        color: 'rgba(245,238,228,.42)',
        fontSize: 18,
        letterSpacing: 5,
      }}>
        PERENUNGAN • 2026
      </div>
    </AbsoluteFill>
  );
};
