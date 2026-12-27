import React from 'react';
import {
  AbsoluteFill, useCurrentFrame, interpolate, Easing,
} from 'remotion';
import project from '../projects/story.json';
import {Background} from './components/Background';
import {Character} from './components/Character';
import {HandwritingCaption} from './components/HandwritingCaption';

export const StoryComposition: React.FC = () => {
  const frame = useCurrentFrame();

  const cameraScale = interpolate(frame, [0, 900], [1.04, 1], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const characterOpacity = interpolate(frame, [0, 45, 840, 900],
    [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  const captionOpacity = interpolate(frame, [75, 115, 850, 900],
    [0, 1, 1, 0], {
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
          top: 75,
          left: 45,
          right: 45,
          height: 900,
          opacity: characterOpacity,
        }}>
          <div style={{
            position: 'absolute',
            width: 590,
            height: 900,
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
            fontSize: 23,
            letterSpacing: 7,
            textAlign: 'center',
            color: project.theme.accent,
            marginBottom: 45,
          }}>
            SEBUAH RENUNGAN
          </div>
          <HandwritingCaption text={project.caption}/>
        </div>
      </AbsoluteFill>

      <div style={{
        position: 'absolute',
        bottom: 75,
        left: 0,
        right: 0,
        textAlign: 'center',
        color: 'rgba(245,238,228,.48)',
        fontSize: 17,
        letterSpacing: 5,
      }}>
        PERENUNGAN • 2026
      </div>
    </AbsoluteFill>
  );
};
