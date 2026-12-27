import React from 'react';
import {Composition} from 'remotion';
import project from '../projects/story.json';
import {StoryComposition} from './StoryComposition';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="CinematicStory"
    component={StoryComposition}
    durationInFrames={project.durationInFrames}
    fps={project.fps}
    width={project.width}
    height={project.height}
  />
);
