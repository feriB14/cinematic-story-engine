import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

export const Background: React.FC = () => {
  const f = useCurrentFrame();

  return (
    <AbsoluteFill style={{
      overflow: 'hidden',
      background: 'linear-gradient(145deg,#111b2a,#263448 52%,#090e18)',
    }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%"
        preserveAspectRatio="xMidYMid slice"
        style={{position: 'absolute', inset: 0}}>
        <defs>
          <linearGradient id="night-window" x2="0" y2="1">
            <stop offset="0" stopColor="#182a40"/>
            <stop offset="1" stopColor="#53647a"/>
          </linearGradient>
          <radialGradient id="lamp-glow">
            <stop offset="0" stopColor="#e9ad6c" stopOpacity=".42"/>
            <stop offset="1" stopColor="#e9ad6c" stopOpacity="0"/>
          </radialGradient>
        </defs>

        {/* Jendela dan kota malam */}
        <rect x="90" y="160" width="900" height="760" rx="16"
          fill="#090f1b" stroke="#48566a" strokeWidth="22"/>
        <rect x="116" y="186" width="848" height="708"
          fill="url(#night-window)"/>
        <path d="M116 760 L210 610 L300 700 L400 555
          L510 690 L610 570 L730 710 L850 570 L964 710 L964 894 L116 894Z"
          fill="#182437"/>
        <path d="M116 820 L240 740 L350 800 L470 690
          L600 820 L760 700 L880 790 L964 730 L964 894 L116 894Z"
          fill="#101a2a"/>
        {Array.from({length: 22}, (_, i) => (
          <rect key={i} x={145 + (i * 137) % 790}
            y={640 + (i * 47) % 210} width="9" height="16"
            fill="#e9bc83" opacity=".5"/>
        ))}
        <path d="M540 186 V894 M116 540 H964"
          stroke="#26364b" strokeWidth="25"/>

        {/* Hujan di kaca */}
        {Array.from({length: 45}, (_, i) => {
          const x = (i * 83 + 25) % 950 + 65;
          const y = ((i * 137 + f * (2 + i % 3)) % 740) + 190;
          return (
            <path key={i} d={`M${x} ${y} l-8 35`}
              stroke="#c5d7e8" strokeWidth="3"
              opacity=".28"/>
          );
        })}

        {/* Dinding, lantai dan meja */}
        <path d="M0 1040 H1080 V1920 H0Z" fill="#111a28"/>
        <path d="M0 1510 Q540 1430 1080 1510 V1920 H0Z"
          fill="#0b111c"/>
        <rect x="70" y="1450" width="940" height="35" rx="8"
          fill="#392e29"/>
        <path d="M110 1480 L95 1830 M970 1480 L990 1830"
          stroke="#201d20" strokeWidth="35"/>
        <rect x="680" y="1370" width="170" height="85" rx="9"
          fill="#252c38"/>
        <path d="M735 1370 L760 1300 L810 1370Z"
          fill="#d6a46f"/>
        <ellipse cx="775" cy="1340" rx="300" ry="320"
          fill="url(#lamp-glow)"/>

        {/* Buku dan benda di meja */}
        <rect x="170" y="1402" width="170" height="34" rx="5"
          fill="#7c5144"/>
        <rect x="185" y="1365" width="155" height="35" rx="5"
          fill="#34465b"/>
        <rect x="400" y="1380" width="210" height="12" rx="5"
          fill="#a5a2a0" opacity=".5"/>
        <rect x="420" y="1400" width="180" height="8" rx="4"
          fill="#a5a2a0" opacity=".3"/>
      </svg>

      {/* Tirai */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0,
        width: 85, background: 'linear-gradient(90deg,#101522,#293347)',
        boxShadow: '18px 0 45px rgba(0,0,0,.3)',
      }}/>
      <div style={{
        position: 'absolute', right: 0, top: 0, bottom: 0,
        width: 85, background: 'linear-gradient(270deg,#101522,#293347)',
        boxShadow: '-18px 0 45px rgba(0,0,0,.3)',
      }}/>

      <AbsoluteFill style={{
        background: 'linear-gradient(180deg,rgba(4,8,15,.12),transparent 45%,rgba(2,5,10,.58))',
      }}/>
    </AbsoluteFill>
  );
};
