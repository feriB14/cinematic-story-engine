import project from '../../projects/story.json';

export type ValidationResult = {
  valid: boolean;
  errors: string[];
};

export const validateStoryProject = (): ValidationResult => {
  const errors: string[] = [];

  if (project.width !== 1080 || project.height !== 1920) {
    errors.push('Resolution must be 1080x1920.');
  }

  if (project.fps !== 30) {
    errors.push('Frame rate must be 30 FPS.');
  }

  if (project.durationInFrames !== 900) {
    errors.push('Duration must be 900 frames.');
  }

  if (!project.caption || !project.caption.trim()) {
    errors.push('Caption must not be empty.');
  }

  if (!project.theme?.background || !project.theme?.text || !project.theme?.accent) {
    errors.push('Theme configuration is incomplete.');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};
