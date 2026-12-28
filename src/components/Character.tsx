import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

export type CharacterProps = {
  x?: number;
  y?: number;
  scale?: number;
  opacity?: number;
  emotion?: 'neutral' | 'sad' | 'hopeful';
};

const clamp = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

const lerp = (frame: number, input: number[], output: number[]) =>
  interpolate(frame, input, output, clamp);

const smooth = (v: number) => v * v * (3 - 2 * v);

export const Character: React.FC<CharacterProps> = ({
  x,
  y,
  scale = 1,
  opacity = 1,
  emotion = 'neutral',
}) => {
  const frame = useCurrentFrame();

  // Timeline aksi: berjalan -> berhenti -> duduk -> berdiri -> melambai.
  const walk = 1 - smooth(lerp(frame, [175, 250], [0, 1]));
  const sit = smooth(lerp(frame, [360, 445], [0, 1])) *
    (1 - smooth(lerp(frame, [535, 625], [0, 1])));
  const wave = smooth(lerp(frame, [700, 765], [0, 1])) *
    (1 - smooth(lerp(frame, [865, 895], [0, 1])));

  const entrance = smooth(lerp(frame, [0, 38], [0, 1]));
  const exit = 1 - smooth(lerp(frame, [875, 900], [0, 1]));

  const step = Math.sin(frame * 0.17);
  const walkBob = Math.abs(step) * 7 * walk;
  const breathing = Math.sin(frame * 0.055) * 2.5;
  const headSway = Math.sin(frame * 0.025) * 1.8;
  const blink = frame % 151 > 147 ? 0.12 : 1;

  const moveX = lerp(frame, [0, 210], [-145, 0]);
  const bodyY = walkBob + breathing - sit * 23;
  const bodyLean = sit * 9;

  // Kaki: paha dan betis memiliki pivot terpisah.
  const leftHip = lerp(frame, [0, 1], [0, 0]) +
    (-step * 22 * walk) + sit * -72;
  const rightHip = (step * 22 * walk) + sit * -78;
  const leftKnee = sit * 100 + Math.max(0, step) * 15 * walk;
  const rightKnee = sit * 105 + Math.max(0, -step) * 15 * walk;

  // Lengan: bahu, siku, pergelangan, dan telapak dikendalikan terpisah.
  const leftShoulder = -10 + step * 24 * walk;
  const rightShoulder = 10 - step * 24 * walk + wave * 145;
  const rightElbow = wave * (-92 + Math.sin(frame * 0.22) * 13);
  const rightWrist = wave * (Math.sin(frame * 0.22) * 17);

  const leftShoulderY = 0;
  const rightShoulderY = 0;

  const headTilt = headSway + (emotion === 'sad' ? 4 : emotion === 'hopeful' ? -2 : 0);

  return (
    <svg
      viewBox="0 0 500 900"
      width={x === undefined && y === undefined ? '100%' : 500 * scale}
      height={x === undefined && y === undefined ? '100%' : 900 * scale}
      x={x}
      y={y}
      style={{overflow: 'visible', opacity: opacity * entrance * exit}}
    >
      <defs>
        <linearGradient id="character-skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2c9a9"/>
          <stop offset=".55" stopColor="#d49b7b"/>
          <stop offset="1" stopColor="#98644f"/>
        </linearGradient>
        <linearGradient id="character-shirt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#43546c"/>
          <stop offset=".48" stopColor="#1c293a"/>
          <stop offset="1" stopColor="#0b1421"/>
        </linearGradient>
        <linearGradient id="character-pants" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#35445a"/>
          <stop offset="1" stopColor="#111a29"/>
        </linearGradient>
        <linearGradient id="character-hair" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#303847"/>
          <stop offset=".5" stopColor="#111722"/>
          <stop offset="1" stopColor="#070b12"/>
        </linearGradient>
        <filter id="character-shadow">
          <feGaussianBlur stdDeviation="8"/>
        </filter>
      </defs>

      <g transform={`translate(${moveX} 0)`}>
        {/* Bayangan kaki */}
        <ellipse
          cx="250" cy="864" rx="145" ry="18"
          fill="#02050a" opacity=".45"
          filter="url(#character-shadow)"
        />

        {/* ================= KAKI KIRI ================= */}
        <g transform={`translate(210 ${580 + bodyY + sit * 35}) rotate(${leftHip})`}>
          {/* Paha kiri */}
          <path
            d="M-34 -4 Q0 -19 34 -4 L31 112 Q20 137 -17 132 L-35 110Z"
            fill="url(#character-pants)" stroke="#0b1220" strokeWidth="7"
          />
          {/* Lutut kiri */}
          <ellipse cx="0" cy="120" rx="31" ry="23" fill="#202d40"/>
          <g transform={`translate(0 120) rotate(${leftKnee})`}>
            {/* Betis kiri */}
            <path
              d="M-27 0 Q0 -12 27 0 L24 112 Q0 132 -25 111Z"
              fill="url(#character-pants)" stroke="#0b1220" strokeWidth="6"
            />
            {/* Ankle */}
            <g transform="translate(0 108)">
              <path d="M-22 0 Q0 9 23 0 L27 31 L-24 31Z" fill="#172235"/>
              {/* Sepatu kiri */}
              <path
                d="M-24 22 Q0 13 24 23 L47 44 Q53 62 30 64
                  L-55 64 Q-72 58 -55 39Z"
                fill="#101724" stroke="#080d16" strokeWidth="6"
              />
              <path d="M-52 47 L36 47" stroke="#8d9bad" strokeWidth="4" opacity=".6"/>
            </g>
          </g>
        </g>

        {/* ================= KAKI KANAN ================= */}
        <g transform={`translate(290 ${580 + bodyY + sit * 35}) rotate(${rightHip})`}>
          {/* Paha kanan */}
          <path
            d="M-34 -4 Q0 -19 34 -4 L35 110 Q20 137 -17 132 L-35 110Z"
            fill="url(#character-pants)" stroke="#0b1220" strokeWidth="7"
          />
          <ellipse cx="0" cy="120" rx="31" ry="23" fill="#202d40"/>
          <g transform={`translate(0 120) rotate(${rightKnee})`}>
            {/* Betis kanan */}
            <path
              d="M-27 0 Q0 -12 27 0 L24 112 Q0 132 -25 111Z"
              fill="url(#character-pants)" stroke="#0b1220" strokeWidth="6"
            />
            <g transform="translate(0 108)">
              <path d="M-22 0 Q0 9 23 0 L27 31 L-24 31Z" fill="#172235"/>
              {/* Sepatu kanan */}
              <path
                d="M-24 22 Q0 13 24 23 L47 44 Q53 62 30 64
                  L-55 64 Q-72 58 -55 39Z"
                fill="#101724" stroke="#080d16" strokeWidth="6"
              />
              <path d="M-52 47 L36 47" stroke="#8d9bad" strokeWidth="4" opacity=".6"/>
            </g>
          </g>
        </g>

        {/* ================= BADAN ================= */}
        <g transform={`translate(0 ${bodyY})`}>
          <g transform={`translate(250 570) rotate(${bodyLean}) translate(-250 -570)`}>
            {/* Torso */}
            <path
              d="M170 295 Q250 260 330 295
                Q365 335 363 500 L345 605
                Q250 640 155 605 L137 500 Q135 340 170 295Z"
              fill="url(#character-shirt)" stroke="#101a29" strokeWidth="9"
            />
            {/* Kerah hoodie */}
            <path
              d="M210 286 Q250 325 290 286 L312 335
                Q250 375 188 335Z"
              fill="#101a29" stroke="#0a111d" strokeWidth="5"
            />
            <path d="M218 330 L250 385 L282 330"
              fill="#111a29" stroke="#526177" strokeWidth="4"/>
            <path d="M250 380 L250 590"
              stroke="#718096" strokeWidth="3" opacity=".28"/>
            <path d="M172 365 Q190 400 184 500 M328 365 Q310 400 316 500"
              stroke="#65748a" strokeWidth="4" opacity=".3" fill="none"/>
            <path d="M194 555 Q250 574 306 555"
              stroke="#536176" strokeWidth="4" opacity=".35" fill="none"/>

            {/* ================= LENGAN KIRI ================= */}
            <g transform={`translate(${leftShoulderY + 164} 335) rotate(${leftShoulder})`}>
              {/* Lengan atas */}
              <path
                d="M0 -8 Q-35 0 -40 75 L-31 103
                  Q-12 119 12 101 L31 18Z"
                fill="url(#character-shirt)" stroke="#101a29" strokeWidth="7"
              />
              {/* Siku kiri */}
              <ellipse cx="-10" cy="101" rx="22" ry="18" fill="#1c293a"/>
              <g transform="translate(-10 101) rotate(-7)">
                {/* Lengan bawah */}
                <path
                  d="M-19 0 Q0 -12 19 0 L17 77
                    Q12 98 -12 91 L-22 75Z"
                  fill="url(#character-shirt)" stroke="#101a29" strokeWidth="6"
                />
                {/* Pergelangan dan tangan */}
                <g transform="translate(0 84)">
                  <path d="M-15 0 Q0 8 15 0 L17 25 L-17 25Z"
                    fill="url(#character-skin)"/>
                  <path
                    d="M-17 20 Q-26 36 -16 55 Q-3 67 13 54
                      L20 34 Q17 18 5 19Z"
                    fill="url(#character-skin)" stroke="#805b4c" strokeWidth="3"
                  />
                  <path d="M-10 43 Q-3 51 5 46"
                    stroke="#9b6a56" strokeWidth="3" fill="none"/>
                </g>
              </g>
            </g>

            {/* ================= LENGAN KANAN ================= */}
            <g transform={`translate(${rightShoulderY + 336} 335) rotate(${rightShoulder})`}>
              {/* Lengan atas */}
              <path
                d="M0 -8 Q35 0 40 75 L31 103
                  Q12 119 -12 101 L-31 18Z"
                fill="url(#character-shirt)" stroke="#101a29" strokeWidth="7"
              />
              {/* Siku kanan */}
              <ellipse cx="10" cy="101" rx="22" ry="18" fill="#1c293a"/>
              <g transform={`translate(10 101) rotate(${rightElbow})`}>
                {/* Lengan bawah */}
                <path
                  d="M-19 0 Q0 -12 19 0 L17 77
                    Q12 98 -12 91 L-22 75Z"
                  fill="url(#character-shirt)" stroke="#101a29" strokeWidth="6"
                />
                {/* Pergelangan */}
                <g transform={`translate(0 84) rotate(${rightWrist})`}>
                  <path d="M-15 0 Q0 8 15 0 L17 25 L-17 25Z"
                    fill="url(#character-skin)"/>
                  {/* Telapak tangan */}
                  <path
                    d="M-17 20 Q-26 36 -16 55 Q-3 67 13 54
                      L20 34 Q17 18 5 19Z"
                    fill="url(#character-skin)" stroke="#805b4c" strokeWidth="3"
                  />
                  {/* Jari-jari tangan terpisah */}
                  <g fill="none" stroke="#d7a184" strokeWidth="5" strokeLinecap="round">
                    <path d="M-13 28 Q-22 9 -15 -2"/>
                    <path d="M-4 24 Q-8 2 -2 -9"/>
                    <path d="M5 24 Q7 4 12 -4"/>
                    <path d="M13 29 Q23 13 25 4"/>
                    <path d="M-13 44 Q-5 53 6 48"/>
                  </g>
                </g>
              </g>
            </g>

            {/* Leher */}
            <path d="M220 238 L220 310 Q250 337 280 310 L280 238Z"
              fill="url(#character-skin)"/>
            <path d="M220 273 Q250 295 280 273"
              stroke="#8c5d4b" strokeWidth="4" opacity=".5" fill="none"/>

            {/* ================= KEPALA ================= */}
            <g transform={`rotate(${headTilt} 250 184)`}>
              {/* Telinga */}
              <ellipse cx="175" cy="192" rx="13" ry="22" fill="#c78d70"/>
              <ellipse cx="325" cy="192" rx="13" ry="22" fill="#c78d70"/>

              {/* Bentuk wajah */}
              <path
                d="M174 158 Q174 85 250 75
                  Q326 85 326 158 L315 237
                  Q300 286 250 289 Q200 286 185 237Z"
                fill="url(#character-skin)" stroke="#805848" strokeWidth="5"
              />

              {/* Rambut belakang */}
              <path
                d="M170 190 Q143 100 207 55
                  Q260 18 315 64 Q365 105 331 200
                  L309 153 Q280 116 250 125
                  Q211 129 184 177Z"
                fill="url(#character-hair)"
              />
              {/* Poni */}
              <path
                d="M177 153 Q161 91 211 59
                  Q238 39 270 53 L253 91
                  Q285 68 312 87 L292 117
                  Q322 107 333 145 L315 178
                  Q294 145 273 139 Q244 130 218 153
                  L193 179Z"
                fill="#111722"
              />
              <path d="M192 105 Q220 58 270 63 M260 61 Q300 57 319 102"
                stroke="#424c5c" strokeWidth="6" fill="none" opacity=".55"/>

              {/* Alis */}
              <path
                d={emotion === 'sad'
                  ? 'M190 174 Q211 160 235 180 M265 180 Q289 160 310 174'
                  : 'M190 174 Q211 159 235 174 M265 174 Q289 159 310 174'}
                stroke="#49342d" strokeWidth="7"
                strokeLinecap="round" fill="none"
              />

              {/* Mata dan kedipan */}
              <g transform={`translate(250 195) scale(1 ${blink}) translate(-250 -195)`}>
                <path d="M192 194 Q213 181 235 196 M265 196 Q287 181 308 194"
                  stroke="#342722" strokeWidth="6"
                  strokeLinecap="round" fill="none"/>
                <ellipse cx="215" cy="195" rx="5" ry="7" fill="#211b1a"/>
                <ellipse cx="285" cy="195" rx="5" ry="7" fill="#211b1a"/>
                <circle cx="217" cy="192" r="2" fill="#fff"/>
                <circle cx="287" cy="192" r="2" fill="#fff"/>
              </g>

              {/* Hidung */}
              <path d="M250 197 L240 228 Q250 237 260 228"
                stroke="#986a57" strokeWidth="4" fill="none"
                strokeLinecap="round"/>

              {/* Ekspresi mulut */}
              <path
                d={emotion === 'sad'
                  ? 'M224 260 Q250 244 276 260'
                  : emotion === 'hopeful'
                    ? 'M224 250 Q250 272 276 250'
                    : 'M224 258 Q250 248 276 258'}
                stroke="#71483d" strokeWidth="5" fill="none"
                strokeLinecap="round"
              />
              <path d="M208 243 Q220 251 232 247 M268 247 Q280 251 292 243"
                stroke="#ad7662" strokeWidth="3" fill="none" opacity=".6"/>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
};
