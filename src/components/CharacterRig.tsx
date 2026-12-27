import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';

export type CharacterRigProps = {
  x?: number;
  y?: number;
  scale?: number;
  opacity?: number;
  emotion?: 'neutral' | 'sad' | 'hopeful';
};

const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };

export const CharacterRig: React.FC<CharacterRigProps> = ({
  x = 540,
  y = 1450,
  scale = 1,
  opacity = 1,
  emotion = 'neutral',
}) => {
  const frame = useCurrentFrame();

  const breath = Math.sin((frame / 30) * Math.PI * 2) * 2.2;
  const headTilt = Math.sin((frame / 90) * Math.PI * 2) * 1.8;
  const armSwing = Math.sin((frame / 75) * Math.PI * 2) * 3;
  const blink = frame % 137 > 133 ? 0.12 : 1;

  const bodyY = interpolate(breath, [-2.2, 2.2], [1.5, -1.5], clamp);
  const shoulderY = interpolate(breath, [-2.2, 2.2], [1, -1], clamp);

  const sad = emotion === 'sad';
  const hopeful = emotion === 'hopeful';

  return (
    <svg
      x={x}
      y={y}
      width={360 * scale}
      height={760 * scale}
      viewBox="0 0 360 760"
      style={{ overflow: 'visible', opacity }}
    >
      <defs>
        <linearGradient id="rig-shirt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#303b4d" />
          <stop offset="1" stopColor="#111a29" />
        </linearGradient>
        <linearGradient id="rig-pants" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#202a39" />
          <stop offset="1" stopColor="#101722" />
        </linearGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="180" cy="733" rx="105" ry="15" fill="#000" opacity=".25" />

      {/* Legs */}
      <g transform={`translate(0 ${bodyY})`}>
        <path d="M132 438 L116 620 Q112 654 119 680 L165 680 L179 470 Z"
          fill="url(#rig-pants)" stroke="#0b1220" strokeWidth="3" />
        <path d="M180 466 L191 620 Q195 653 187 680 L235 680 L232 620 L222 440 Z"
          fill="#182231" stroke="#0b1220" strokeWidth="3" />
        <path d="M118 671 Q140 661 166 675 L171 702 Q168 715 111 715 Q98 710 105 692 Z"
          fill="#111827" />
        <path d="M187 674 Q211 661 236 674 L253 699 Q258 714 195 715 Q181 711 183 697 Z"
          fill="#111827" />
        <path d="M110 702 Q138 708 168 701 M190 702 Q219 708 250 701"
          stroke="#526071" strokeWidth="3" fill="none" opacity=".5" />
      </g>

      {/* Torso */}
      <g transform={`translate(0 ${bodyY})`}>
        <path d="M125 230 Q180 207 235 230 L257 423 Q224 452 180 450 Q135 452 103 423 Z"
          fill="url(#rig-shirt)" stroke="#0b1220" strokeWidth="4" />
        <path d="M180 235 L180 437" stroke="#667386" strokeWidth="2" opacity=".2" />
        <path d="M142 253 Q180 270 218 253" fill="none" stroke="#64748b" strokeWidth="3" opacity=".25" />
        <path d="M160 291 L200 291 L194 330 L166 330 Z" fill="#202d40" opacity=".65" />
      </g>

      {/* Left arm */}
      <g transform={`translate(0 ${shoulderY}) rotate(${armSwing - 4} 126 258)`}>
        <path d="M128 250 Q105 258 96 293 L75 390 Q70 411 87 419 Q103 424 112 402 L145 306 Z"
          fill="#263246" stroke="#0b1220" strokeWidth="4" />
        <path d="M75 390 Q61 417 79 438 Q94 451 108 430 L112 405 Z"
          fill="#b8795c" stroke="#704b40" strokeWidth="3" />
      </g>

      {/* Right arm */}
      <g transform={`translate(0 ${shoulderY}) rotate(${-armSwing + 3} 234 258)`}>
        <path d="M232 250 Q255 258 264 293 L285 390 Q290 411 273 419 Q257 424 248 402 L215 306 Z"
          fill="#263246" stroke="#0b1220" strokeWidth="4" />
        <path d="M285 390 Q299 417 281 438 Q266 451 252 430 L248 405 Z"
          fill="#b8795c" stroke="#704b40" strokeWidth="3" />
      </g>

      {/* Neck */}
      <path d="M155 207 L155 246 Q180 265 205 246 L205 207 Z"
        fill="#b8795c" />

      {/* Head pivot */}
      <g transform={`rotate(${headTilt + (sad ? 4 : hopeful ? -2 : 0)} 180 150)`}>
        <path d="M116 107 Q116 40 180 38 Q244 40 244 107 L235 181 Q224 220 180 224 Q136 220 125 181 Z"
          fill="#bd8468" stroke="#805644" strokeWidth="3" />

        {/* Ears */}
        <ellipse cx="116" cy="145" rx="12" ry="22" fill="#b8795c" />
        <ellipse cx="244" cy="145" rx="12" ry="22" fill="#b8795c" />

        {/* Hair */}
        <path d="M115 126 Q102 70 130 39 Q145 10 188 20 Q235 18 250 67
          Q260 94 245 126 L231 99 Q213 83 192 79 Q162 91 137 78
          Q132 111 115 126 Z"
          fill="#11151d" />
        <path d="M135 57 Q157 25 193 34 Q218 35 235 60"
          fill="none" stroke="#343b48" strokeWidth="8" strokeLinecap="round" />

        {/* Eyes */}
        <g transform={`scale(1 ${blink})`} transform-origin="180 139">
          <path d={sad ? 'M145 139 Q157 132 169 140' : 'M145 139 Q157 145 169 139'}
            fill="none" stroke="#28211f" strokeWidth="4" strokeLinecap="round" />
          <path d={sad ? 'M191 140 Q203 132 215 139' : 'M191 139 Q203 145 215 139'}
            fill="none" stroke="#28211f" strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Nose and mouth */}
        <path d="M179 143 L173 168 Q180 173 188 168"
          fill="none" stroke="#875b4b" strokeWidth="3" strokeLinecap="round" />
        <path
          d={sad ? 'M159 190 Q180 178 201 190' : hopeful ? 'M158 184 Q180 202 202 184' : 'M160 188 Q180 192 200 188'}
          fill="none" stroke="#633e38" strokeWidth="4" strokeLinecap="round"
        />
      </g>
    </svg>
  );
};
