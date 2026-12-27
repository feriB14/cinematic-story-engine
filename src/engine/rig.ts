import type {CharacterRig} from './types';

export const characterRig: CharacterRig = {
  head: {x: 250, y: 190},
  torso: {x: 250, y: 420},
  leftArm: {x: 170, y: 340},
  rightArm: {x: 330, y: 340},
  leftHand: {x: 125, y: 590},
  rightHand: {x: 375, y: 590},
  leftLeg: {x: 195, y: 620},
  rightLeg: {x: 305, y: 620},
};

export const rigLayers = [
  'back-hair',
  'left-leg',
  'right-leg',
  'torso',
  'left-arm',
  'right-arm',
  'neck',
  'head',
  'front-hair',
  'face',
] as const;
