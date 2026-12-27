export type Point = {
  x: number;
  y: number;
};

export type CharacterRig = {
  head: Point;
  torso: Point;
  leftArm: Point;
  rightArm: Point;
  leftHand: Point;
  rightHand: Point;
  leftLeg: Point;
  rightLeg: Point;
};

export type StoryProject = {
  id: string;
  title: string;
  width: number;
  height: number;
  fps: number;
  durationInFrames: number;
  caption: string;
  theme: {
    background: string;
    accent: string;
    text: string;
  };
};
