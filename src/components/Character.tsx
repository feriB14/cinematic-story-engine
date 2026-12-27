import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {characterRig} from '../engine/rig';

export const Character: React.FC = () => {
  const frame = useCurrentFrame();

  const breathing = Math.sin(frame * 0.055) * 3;
  const headRotation = Math.sin(frame * 0.018) * 2.2;
  const armRotation = Math.sin(frame * 0.025) * 3;
  const bodyOpacity = interpolate(frame, [0, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg
      viewBox="0 0 500 900"
      width="100%"
      height="100%"
      role="img"
      aria-label="Ilustrasi karakter laki-laki"
      style={{overflow: 'visible', opacity: bodyOpacity}}
    >
      <defs>
        <linearGradient id="character-coat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#424d61"/>
          <stop offset="100%" stopColor="#171e2b"/>
        </linearGradient>

        <linearGradient id="character-skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e0b496"/>
          <stop offset="100%" stopColor="#a77962"/>
        </linearGradient>

        <linearGradient id="character-trousers" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#303b4d"/>
          <stop offset="100%" stopColor="#151c29"/>
        </linearGradient>
      </defs>

      {/* BACK HAIR */}
      <path
        d="M168 190 Q140 95 213 70 Q300 35 340 125 L330 220Z"
        fill="#10151f"
      />

      {/* LEGS */}
      <g stroke="#111722" strokeWidth="9" strokeLinejoin="round">
        <path
          d="M190 590 L180 800 Q177 830 145 846 L126 853 Q112 869 140 875 L230 875 Q249 868 235 849 L235 800 L253 620Z"
          fill="url(#character-trousers)"
        />
        <path
          d="M270 590 L294 800 Q298 830 329 846 L350 853 Q366 869 338 875 L250 875 Q233 868 247 849 L240 800 L222 620Z"
          fill="url(#character-trousers)"
        />
      </g>

      {/* TORSO */}
      <g transform={`translate(0 ${breathing})`}>
        <path
          d="M165 300 Q250 260 335 300 L365 590 Q310 645 145 600Z"
          fill="url(#character-coat)"
          stroke="#111722"
          strokeWidth="10"
        />

        <path
          d="M218 300 L250 365 L282 300"
          fill="#d5c9bc"
        />

        <path
          d="M250 365 L265 590"
          stroke="#687489"
          strokeWidth="5"
          opacity=".5"
        />

        {/* LEFT ARM */}
        <g transform={`rotate(${-5 + armRotation} ${characterRig.leftArm.x} ${characterRig.leftArm.y})`}>
          <path
            d="M170 325 Q130 350 125 455 L105 560 Q105 590 130 590 Q150 585 150 555 L185 410Z"
            fill="url(#character-coat)"
            stroke="#111722"
            strokeWidth="9"
          />
          <path
            d="M105 560 Q85 585 105 610 Q125 625 145 600 L140 575Z"
            fill="url(#character-skin)"
          />
        </g>

        {/* RIGHT ARM */}
        <g transform={`rotate(${-armRotation + 5} ${characterRig.rightArm.x} ${characterRig.rightArm.y})`}>
          <path
            d="M330 325 Q370 350 375 455 L395 560 Q395 590 370 590 Q350 585 350 555 L315 410Z"
            fill="url(#character-coat)"
            stroke="#111722"
            strokeWidth="9"
          />
          <path
            d="M395 560 Q415 585 395 610 Q375 625 355 600 L360 575Z"
            fill="url(#character-skin)"
          />
        </g>

        {/* NECK */}
        <path
          d="M220 260 L220 320 Q250 345 280 320 L280 260Z"
          fill="url(#character-skin)"
        />

        {/* HEAD PIVOT */}
        <g transform={`rotate(${headRotation} ${characterRig.head.x} ${characterRig.head.y})`}>
          <ellipse
            cx="250"
            cy="195"
            rx="78"
            ry="100"
            fill="url(#character-skin)"
            stroke="#171b24"
            strokeWidth="8"
          />

          {/* HAIR */}
          <path
            d="M174 185 Q160 80 245 80 Q330 75 330 170 Q300 130 270 135 Q225 145 174 185Z"
            fill="#10151f"
          />

          {/* EYES */}
          <path
            d="M190 198 Q205 190 220 198 M280 198 Q295 190 310 198"
            stroke="#30251f"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
          />

          {/* NOSE */}
          <path
            d="M248 205 L240 232 L257 235"
            stroke="#946b58"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />

          {/* MOUTH */}
          <path
            d="M232 253 Q250 260 268 253"
            stroke="#704c40"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
};
