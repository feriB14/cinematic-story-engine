import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';

type Glyph = {
  path: string;
  width: number;
};

const glyphs: Record<string, Glyph> = {
  a:{path:'M34 48 Q10 55 12 30 Q14 8 31 16 Q45 24 32 48 Q27 58 42 48',width:48},
  b:{path:'M12 5 L12 52 M13 32 Q30 8 42 25 Q53 44 30 50 Q17 54 13 43',width:48},
  c:{path:'M42 20 Q19 7 12 29 Q5 52 40 47',width:48},
  d:{path:'M40 5 L40 51 M40 30 Q25 8 12 25 Q1 45 23 50 Q37 51 40 39',width:48},
  e:{path:'M12 32 Q45 32 40 20 Q32 7 17 20 Q2 38 18 48 Q30 55 43 43',width:48},
  f:{path:'M30 7 Q17 1 16 22 L16 55 M7 27 L36 25',width:42},
  g:{path:'M40 18 Q18 8 12 28 Q7 48 29 48 Q40 46 40 27 L40 51 Q40 69 14 65',width:48},
  h:{path:'M12 5 L12 53 M13 32 Q28 9 39 22 Q44 29 42 52',width:48},
  i:{path:'M20 22 L20 52 M20 9 L21 10',width:30},
  j:{path:'M31 22 L31 55 Q31 68 13 65 M31 9 L32 10',width:38},
  k:{path:'M12 5 L12 53 M40 18 L14 37 L43 53',width:48},
  l:{path:'M20 5 L20 53',width:30},
  m:{path:'M8 52 L9 22 Q22 8 28 25 L28 52 M28 26 Q43 8 48 25 L49 52',width:58},
  n:{path:'M12 52 L12 22 Q30 8 39 24 L40 52',width:48},
  o:{path:'M27 15 Q47 15 43 36 Q40 55 21 50 Q7 47 11 29 Q14 16 27 15Z',width:48},
  p:{path:'M12 68 L12 20 Q29 7 41 24 Q51 43 30 50 Q17 53 12 42',width:48},
  q:{path:'M40 18 Q18 8 12 28 Q7 48 29 48 Q40 46 40 27 L42 68',width:48},
  r:{path:'M12 52 L12 22 Q24 9 40 20',width:44},
  s:{path:'M40 19 Q17 7 12 23 Q8 34 31 35 Q51 39 39 49 Q25 56 10 45',width:48},
  t:{path:'M23 8 L22 43 Q22 55 39 48 M9 24 L38 24',width:44},
  u:{path:'M11 19 L12 41 Q15 57 29 48 Q39 42 40 20 L40 52',width:48},
  v:{path:'M10 20 L26 52 L43 20',width:48},
  w:{path:'M8 20 L17 52 L29 29 L39 52 L50 20',width:58},
  x:{path:'M11 19 L42 52 M42 19 L11 52',width:48},
  y:{path:'M10 20 L26 49 L42 20 L27 65',width:48},
  z:{path:'M11 20 L42 20 L12 51 L43 51',width:48},
  '0':{path:'M27 8 Q47 8 43 32 Q40 57 22 52 Q7 47 12 25 Q15 8 27 8Z',width:48},
  '1':{path:'M16 18 L29 8 L29 53',width:48},
  '2':{path:'M12 19 Q25 1 40 15 Q51 28 12 52 L43 52',width:48},
  '3':{path:'M12 14 Q39 2 42 19 Q43 29 26 31 Q48 30 43 44 Q37 57 12 49',width:48},
  ',':{path:'M22 48 Q23 59 14 65',width:25},
  '.':{path:'M20 49 L21 50',width:25},
  "'":{path:'M20 7 L18 20',width:22},
  '-':{path:'M12 32 L37 32',width:35},
};

const splitLines = (text: string, maxChars: number): string[] => {
  const words = text.toLowerCase().trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }

  if (current) lines.push(current);
  return lines;
};

export const HandwritingCaption: React.FC<{text: string}> = ({text}) => {
  const frame = useCurrentFrame();
  const lines = splitLines(text, 23);
  const totalChars = Math.max(1, text.replace(/\s/g, '').length);
  const startFrame = 115;
  const drawDuration = 470;
  const lineHeight = 112;
  const characterDelay = drawDuration / totalChars;

  let characterIndex = 0;

  return (
    <svg
      viewBox={`0 0 1000 ${Math.max(180, lines.length * lineHeight + 30)}`}
      width="100%"
      style={{overflow: 'visible'}}
      aria-label={text}
    >
      {lines.map((line, lineIndex) => {
        const characters = line.split('');
        const lineWidth = characters.reduce(
          (sum, char) => sum + (glyphs[char]?.width ?? 24) + 7,
          0,
        );
        let x = Math.max(15, (1000 - lineWidth) / 2);

        return (
          <g key={`${lineIndex}-${line}`} transform={`translate(0 ${lineIndex * lineHeight})`}>
            {characters.map((char, charIndex) => {
              if (char === ' ') {
                x += 25;
                return null;
              }

              const glyph = glyphs[char];
              const current = characterIndex++;
              const progress = interpolate(
                frame - startFrame - current * characterDelay,
                [0, 12],
                [0, 1],
                {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                },
              );

              if (!glyph) {
                x += 25;
                return null;
              }

              const element = (
                <path
                  key={`${lineIndex}-${charIndex}`}
                  d={glyph.path}
                  transform={`translate(${x} 12)`}
                  fill="none"
                  stroke="#f5eee4"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={100}
                  strokeDasharray={100}
                  strokeDashoffset={100 - progress * 100}
                />
              );

              x += glyph.width + 7;
              return element;
            })}
          </g>
        );
      })}
    </svg>
  );
};
