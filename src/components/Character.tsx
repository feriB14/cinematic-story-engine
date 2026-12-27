import React from 'react';
import {useCurrentFrame, interpolate, Easing} from 'remotion';

const clamp = (v: number, a: number, b: number) =>
  Math.max(a, Math.min(b, v));

export const Character: React.FC = () => {
  const f = useCurrentFrame();

  // Urutan aksi: berjalan, berdiri, duduk, melambai.
  const walk = 1 - interpolate(f, [0, 245], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const sit = interpolate(f, [430, 535, 680, 730], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const wave = interpolate(f, [690, 750, 890], [0, 1, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const entrance = interpolate(f, [0, 45], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const step = Math.sin(f * .16) * 19 * walk;
  const bodyBob = Math.abs(Math.sin(f * .16)) * 8 * walk;
  const breathing = Math.sin(f * .055) * 3;
  const headTurn = Math.sin(f * .018) * 2.2;
  const blink = f % 157 > 153 ? .12 : 1;

  const leftLeg = -step * .8;
  const rightLeg = step * .8;
  const leftArm = step * .65;
  const rightArm = -step * .65 - wave * 125;

  return (
    <svg viewBox="0 0 500 900" width="100%" height="100%"
      style={{overflow: 'visible', opacity: entrance}}>
      <defs>
        <linearGradient id="skin-rig" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2c9a9"/>
          <stop offset=".55" stopColor="#d49b7b"/>
          <stop offset="1" stopColor="#98644f"/>
        </linearGradient>
        <linearGradient id="hoodie-rig" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#38485e"/>
          <stop offset=".48" stopColor="#1c293a"/>
          <stop offset="1" stopColor="#0b1421"/>
        </linearGradient>
        <linearGradient id="pants-rig" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#263348"/>
          <stop offset="1" stopColor="#111a29"/>
        </linearGradient>
        <linearGradient id="hair-rig" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#303847"/>
          <stop offset=".45" stopColor="#111722"/>
          <stop offset="1" stopColor="#070b12"/>
        </linearGradient>
        <filter id="soft-shadow-rig">
          <feGaussianBlur stdDeviation="8"/>
        </filter>
      </defs>

      <ellipse cx="250" cy="858" rx="150" ry="22"
        fill="#02050a" opacity=".48" filter="url(#soft-shadow-rig)"/>

      {/* LAYER: kaki kiri dan sepatu */}
      <g transform={`translate(0 ${sit * 95})`}>
        <g transform={`rotate(${leftLeg + sit * 75} 205 570)`}>
          <path d="M176 550 Q218 545 246 570 L229 730
            L220 805 Q197 826 169 808 L164 725Z"
            fill="url(#pants-rig)" stroke="#0b1220" strokeWidth="7"/>
          <path d="M169 790 Q194 800 221 787 L217 836
            Q196 852 160 839Z" fill="#111a29"/>
          <path d="M160 824 Q195 812 225 835 L244 853
            Q247 871 225 876 L132 876 Q112 867 129 848Z"
            fill="#101724" stroke="#080d16" strokeWidth="6"/>
          <path d="M135 857 L229 857" stroke="#8d9bad"
            strokeWidth="4" opacity=".6"/>
        </g>
      </g>

      {/* LAYER: kaki kanan dan sepatu */}
      <g transform={`translate(0 ${sit * 80})`}>
        <g transform={`rotate(${rightLeg - sit * 65} 290 570)`}>
          <path d="M254 565 Q300 548 329 575 L342 730
            L350 806 Q324 831 294 809 L279 730Z"
            fill="url(#pants-rig)" stroke="#0b1220" strokeWidth="7"/>
          <path d="M296 790 Q324 802 350 785 L357 836
            Q331 852 299 837Z" fill="#111a29"/>
          <path d="M302 824 Q335 814 358 837 L379 851
            Q391 870 365 876 L279 876 Q258 867 276 848Z"
            fill="#101724" stroke="#080d16" strokeWidth="6"/>
          <path d="M282 857 L368 857" stroke="#8d9bad"
            strokeWidth="4" opacity=".6"/>
        </g>
      </g>

      {/* LAYER: badan / hoodie */}
      <g transform={`translate(0 ${bodyBob + breathing - sit * 25})`}>
        <path d="M170 295 Q250 260 330 295
          Q365 335 363 500 L345 605
          Q250 640 155 605 L137 500 Q135 340 170 295Z"
          fill="url(#hoodie-rig)" stroke="#101a29" strokeWidth="9"/>
        <path d="M210 286 Q250 325 290 286
          L312 335 Q250 375 188 335Z"
          fill="#101a29" stroke="#0a111d" strokeWidth="5"/>
        <path d="M218 330 L250 385 L282 330"
          fill="#111a29" stroke="#526177" strokeWidth="4"/>
        <path d="M250 380 L250 590" stroke="#718096"
          strokeWidth="3" opacity=".28"/>
        <path d="M172 365 Q190 400 184 500"
          stroke="#65748a" strokeWidth="4" opacity=".3" fill="none"/>
        <path d="M328 365 Q310 400 316 500"
          stroke="#65748a" strokeWidth="4" opacity=".3" fill="none"/>
        <path d="M194 555 Q250 574 306 555"
          stroke="#536176" strokeWidth="4" opacity=".35" fill="none"/>

        {/* LAYER: lengan kiri, pivot bahu */}
        <g transform={`rotate(${leftArm} 164 335)`}>
          <path d="M164 326 Q126 338 123 421 L112 523
            Q105 553 130 561 Q153 564 161 535
            L193 413 L207 350Z"
            fill="url(#hoodie-rig)" stroke="#101a29" strokeWidth="8"/>
          <path d="M112 520 Q91 549 105 578
            Q120 600 144 580 L154 550Z"
            fill="url(#skin-rig)" stroke="#805b4c" strokeWidth="4"/>
          <path d="M112 565 Q124 578 141 571"
            stroke="#8f6655" strokeWidth="3" fill="none"/>
        </g>

        {/* LAYER: lengan kanan, pivot bahu */}
        <g transform={`rotate(${rightArm} 336 335)`}>
          <path d="M336 326 Q374 338 377 421 L388 523
            Q395 553 370 561 Q347 564 339 535
            L307 413 L293 350Z"
            fill="url(#hoodie-rig)" stroke="#101a29" strokeWidth="8"/>
          <path d="M388 520 Q409 549 395 578
            Q380 600 356 580 L346 550Z"
            fill="url(#skin-rig)" stroke="#805b4c" strokeWidth="4"/>
          <path d="M360 570 Q378 580 392 565"
            stroke="#8f6655" strokeWidth="3" fill="none"/>
          {/* Jari tangan terpisah secara visual */}
          <path d="M370 579 Q365 598 373 606 M382 579 Q381 599 389 602"
            fill="none" stroke="#d7a184" strokeWidth="5"
            strokeLinecap="round"/>
        </g>

        {/* LAYER: leher */}
        <path d="M220 238 L220 310 Q250 337 280 310 L280 238Z"
          fill="url(#skin-rig)"/>
        <path d="M220 273 Q250 295 280 273"
          stroke="#8c5d4b" strokeWidth="4" opacity=".5" fill="none"/>

        {/* LAYER: kepala dan wajah */}
        <g transform={`rotate(${headTurn} 250 184)`}>
          <path d="M174 158 Q174 85 250 75
            Q326 85 326 158 L315 237
            Q300 286 250 289 Q200 286 185 237Z"
            fill="url(#skin-rig)" stroke="#805848" strokeWidth="5"/>
          <ellipse cx="175" cy="192" rx="13" ry="22" fill="#c78d70"/>
          <ellipse cx="325" cy="192" rx="13" ry="22" fill="#c78d70"/>

          {/* Rambut belakang */}
          <path d="M170 190 Q143 100 207 55
            Q260 18 315 64 Q365 105 331 200
            L309 153 Q280 116 250 125
            Q211 129 184 177Z"
            fill="url(#hair-rig)"/>
          {/* Poni depan */}
          <path d="M177 153 Q161 91 211 59
            Q238 39 270 53 L253 91
            Q285 68 312 87 L292 117
            Q322 107 333 145 L315 178
            Q294 145 273 139 Q244 130 218 153
            L193 179Z" fill="#111722"/>
          <path d="M192 105 Q220 58 270 63"
            stroke="#424c5c" strokeWidth="7" fill="none" opacity=".65"/>
          <path d="M260 61 Q300 57 319 102"
            stroke="#343e4e" strokeWidth="5" fill="none" opacity=".5"/>

          {/* Alis */}
          <path d="M190 174 Q211 159 235 174
            M265 174 Q289 159 310 174"
            stroke="#49342d" strokeWidth="7"
            strokeLinecap="round" fill="none"/>

          {/* Mata dan kedipan */}
          <g transform={`translate(250 195) scale(1 ${blink}) translate(-250 -195)`}>
            <path d="M192 194 Q213 181 235 196
              M265 196 Q287 181 308 194"
              stroke="#342722" strokeWidth="6"
              strokeLinecap="round" fill="none"/>
            <ellipse cx="215" cy="195" rx="5" ry="7" fill="#211b1a"/>
            <ellipse cx="285" cy="195" rx="5" ry="7" fill="#211b1a"/>
            <circle cx="217" cy="192" r="2" fill="#fff"/>
            <circle cx="287" cy="192" r="2" fill="#fff"/>
          </g>
          <path d="M250 197 L240 228 Q250 237 260 228"
            stroke="#986a57" strokeWidth="4" fill="none"
            strokeLinecap="round"/>
          <path d="M224 258 Q250 248 276 258"
            stroke="#71483d" strokeWidth="5" fill="none"
            strokeLinecap="round"/>
          <path d="M208 243 Q220 251 232 247 M268 247 Q280 251 292 243"
            stroke="#ad7662" strokeWidth="3" fill="none" opacity=".6"/>
        </g>
      </g>
    </svg>
  );
};
