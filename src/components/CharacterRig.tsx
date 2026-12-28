import React from 'react';
import {Character, CharacterProps} from './Character';

export type CharacterRigProps = CharacterProps;

export const CharacterRig: React.FC<CharacterRigProps> = (props) => (
  <Character {...props}/>
);
