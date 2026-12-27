import React from 'react';
import {useCurrentFrame, interpolate, Easing} from 'remotion';

export const Character: React.FC = () => {
  const f = useCurrentFrame();
  const breath = Math.sin(f * .055) * 3;
  const head = Math.sin(f * .018) * 1.5;
  const arm = Math.sin(f * .025) * 2.5;
  const blink = f % 151 > 147 ? .12 : 1;
  const entrance = interpolate(f, [0, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <svg viewBox="0 0 500 900" width="100%" height="100%"
      style={{overflow: 'visible', opacity: entrance}}>
      <defs>
        <linearGradient id="skin" x2="1" y2="1">
          <stop offset="0" stopColor="#e6b99a"/>
          <stop offset=".55" stopColor="#c48d70"/>
          <stop offset="1" stopColor="#8f5f50"/>
        </linearGradient>
        <linearGradient id="shirt" x2="1" y2="1">
          <stop offset="0" stopColor="#465367"/>
          <stop offset=".5" stopColor="#273244"/>
          <stop offset="1" stopColor="#121a27"/>
        </linearGradient>
        <linearGradient id="pants" x2="1" y2="0">
          <stop offset="0" stopColor="#293345"/>
          <stop offset="1" stopColor="#101722"/>
        </linearGradient>
      </defs>

      <ellipse cx="250" cy="866" rx="150" ry="20" fill="#02050a" opacity=".5"/>

      {/* Kaki dan sepatu */}
      <g transform={`translate(0 ${breath * .35})`}>
        <path d="M178 570 L165 780 Q155 815 135 830 L115 846
          Q105 865 132 870 L235 870 Q250 862 236 840
          L230 780 L255 600Z" fill="url(#pants)" stroke="#111722" strokeWidth="8"/>
        <path d="M270 580 L292 780 Q298 815 325 832 L355 847
          Q370 866 340 870 L250 870 Q232 860 246 840
          L245 780 L225 600Z" fill="url(#pants)" stroke="#111722" strokeWidth="8"/>
        <path d="M118 846 Q160 832 228 850 L238 870 L115 875Z" fill="#090e17"/>
        <path d="M250 850 Q310 832 360 850 L370 872 L250 875Z" fill="#090e17"/>
      </g>

      {/* Tubuh */}
      <g transform={`translate(0 ${breath})`}>
        <path d="M170 300 Q250 270 330 300 L370 590
          Q310 635 145 605Z" fill="url(#shirt)" stroke="#111722" strokeWidth="9"/>
        <path d="M215 300 L250 370 L285 300"
          fill="#d8d2c9" opacity=".75"/>
        <path d="M250 370 L258 590" stroke="#7b8795"
          strokeWidth="4" opacity=".25"/>
        <path d="M180 340 Q250 365 320 340"
          fill="none" stroke="#8290a0" strokeWidth="4" opacity=".18"/>

        {/* Lengan kiri */}
        <g transform={`rotate(${arm - 4} 170 330)`}>
          <path d="M170 320 Q130 340 125 430 L110 550
            Q105 585 130 590 Q155 590 160 555 L195 410Z"
            fill="url(#shirt)" stroke="#111722" strokeWidth="8"/>
          <path d="M110 550 Q85 580 105 610 Q125 630 148 602
            L145 570Z" fill="url(#skin)"/>
          <path d="M110 590 Q120 605 137 603" fill="none"
            stroke="#754f43" strokeWidth="3"/>
        </g>

        {/* Lengan kanan */}
        <g transform={`rotate(${-arm + 4} 330 330)`}>
          <path d="M330 320 Q370 340 375 430 L390 550
            Q395 585 370 590 Q345 590 340 555 L305 410Z"
            fill="url(#shirt)" stroke="#111722" strokeWidth="8"/>
          <path d="M390 550 Q415 580 395 610 Q375 630 352 602
            L355 570Z" fill="url(#skin)"/>
        </g>

        {/* Leher */}
        <path d="M220 250 L220 320 Q250 345 280 320 L280 250Z"
          fill="url(#skin)"/>
        <path d="M220 275 Q250 295 280 275" fill="none"
          stroke="#8e5e4e" strokeWidth="4" opacity=".45"/>

        {/* Kepala */}
        <g transform={`rotate(${head} 250 190)`}>
          <path d="M174 170 Q170 100 210 80 Q250 55 290 80
            Q330 105 326 180 L315 245 Q300 290 250 290
            Q200 285 185 245Z" fill="url(#skin)" stroke="#805848" strokeWidth="5"/>
          <ellipse cx="174" cy="195" rx="13" ry="23" fill="#bd866d"/>
          <ellipse cx="326" cy="195" rx="13" ry="23" fill="#bd866d"/>

          {/* Rambut berlapis */}
          <path d="M170 190 Q150 110 205 65 Q255 25 310 72
            Q355 110 328 190 L310 150 Q285 115 260 120
            Q215 135 185 175Z" fill="#10151d"/>
          <path d="M185 125 Q205 65 265 70 Q305 70 325 120
            Q292 95 270 105 Q230 110 205 145Z" fill="#252d39"/>
          <path d="M185 165 Q200 130 225 120"
            fill="none" stroke="#3a414c" strokeWidth="7" opacity=".6"/>

          {/* Alis dan mata */}
          <path d="M190 175 Q215 160 235 176 M265 176 Q290 160 310 175"
            fill="none" stroke="#49332c" strokeWidth="7" strokeLinecap="round"/>
          <g transform={`translate(250 195) scale(1 ${blink}) translate(-250 -195)`}>
            <path d="M193 195 Q212 185 233 197 M267 197 Q288 185 307 195"
              fill="none" stroke="#342722" strokeWidth="6" strokeLinecap="round"/>
            <circle cx="215" cy="195" r="4" fill="#211b1a"/>
            <circle cx="285" cy="195" r="4" fill="#211b1a"/>
          </g>
          <path d="M250 195 L240 230 Q250 238 260 230"
            fill="none" stroke="#986a57" strokeWidth="4" strokeLinecap="round"/>
          <path d="M225 260 Q250 250 275 260"
            fill="none" stroke="#71483d" strokeWidth="5" strokeLinecap="round"/>
          <path d="M208 245 Q220 255 232 250 M268 250 Q280 255 292 245"
            fill="none" stroke="#a66e5d" strokeWidth="3" opacity=".5"/>
        </g>
      </g>
    </svg>
  );
};
