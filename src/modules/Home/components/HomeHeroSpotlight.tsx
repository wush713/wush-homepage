'use client';

import { PropsWithChildren, useState } from 'react';
import useAppTheme from '@/packages/libs/AppTheme/useAppTheme';

const SPOTLIGHT_RADIUS = 160;
const LAYER_1_ROWS = 6;
const LAYER_2_ROWS = 10;
const LAYER_1_LINE = 'WUSH'.repeat(24);
const LAYER_2_LINE = 'WUSH'.repeat(34);
const LAYER_1_TEXT_MASK = 'radial-gradient(circle at center, transparent 0%, transparent 28%, rgba(0,0,0,0.45) 48%, rgba(0,0,0,0.78) 68%, rgba(0,0,0,1) 100%)';
const LAYER_2_TEXT_MASK = 'radial-gradient(circle at center, transparent 0%, transparent 18%, rgba(0,0,0,0.45) 40%, rgba(0,0,0,0.78) 62%, rgba(0,0,0,1) 100%)';

interface LayerVisual {
  id: 'layer1'|'layer2';
  backgroundColor: string;
  rows: number;
  line: string;
  textColor: string;
  textClassName: string;
  textStyle: {
    fontSize: string;
    letterSpacing: string;
    oddOffset: string;
  };
  mask: string;
}

const LAYER_1: LayerVisual = {
  id: 'layer1',
  backgroundColor: '#FBF7F5',
  rows: LAYER_1_ROWS,
  line: LAYER_1_LINE,
  textColor: '#121212',
  textClassName: 'whitespace-nowrap font-black leading-none',
  textStyle: {
    fontSize: 'clamp(2.25rem, 7vw, 5rem)',
    letterSpacing: '0.42em',
    oddOffset: '3.1rem'
  },
  mask: LAYER_1_TEXT_MASK
};

const LAYER_2: LayerVisual = {
  id: 'layer2',
  backgroundColor: '#000000',
  rows: LAYER_2_ROWS,
  line: LAYER_2_LINE,
  textColor: '#F4F1EE',
  textClassName: 'whitespace-nowrap font-extrabold leading-none',
  textStyle: {
    fontSize: 'clamp(1.4rem, 3.6vw, 2.2rem)',
    letterSpacing: '0.22em',
    oddOffset: '1.8rem'
  },
  mask: LAYER_2_TEXT_MASK
};

function HomeHeroSpotlight({ children }: PropsWithChildren) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const { isDark } = useAppTheme();

  const baseLayer = isDark ? LAYER_2 : LAYER_1;
  const revealLayer = isDark ? LAYER_1 : LAYER_2;

  return (
    <div
      className="relative overflow-hidden"
      style={{
        height: '70vh'
      }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setPointer({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top
        });
      }}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ backgroundColor: baseLayer.backgroundColor }}
      >
        <div
          className="absolute inset-0 flex flex-col justify-evenly select-none overflow-hidden"
          style={{
            WebkitMaskImage: baseLayer.mask,
            maskImage: baseLayer.mask
          }}
        >
          {Array.from({ length: baseLayer.rows }).map((_, index) => (
            <p
              key={`${baseLayer.id}-line-${index}`}
              className={baseLayer.textClassName}
              style={{
                color: baseLayer.textColor,
                fontSize: baseLayer.textStyle.fontSize,
                letterSpacing: baseLayer.textStyle.letterSpacing,
                transform: index % 2 === 0 ? 'translateX(0)' : `translateX(${baseLayer.textStyle.oddOffset})`
              }}
            >
              {baseLayer.line}
            </p>
          ))}
        </div>
        {baseLayer.id === 'layer2' && (
          <div className="absolute inset-0 font-serif flex flex-col items-center justify-center text-center">
            <div className="base-container relative z-10">
              <div className="rounded-2xl p-8 -translate-y-6">
                <h2
                  className="text-2xl md:text-4xl font-bold"
                  style={{
                    color: '#FBF7F5'
                  }}
                >
                  Hello 👋，I&apos;m Wush
                </h2>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="relative z-[1] h-full">
        {children}
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          backgroundColor: revealLayer.backgroundColor,
          opacity: isHovering ? 1 : 0.96,
          clipPath: isHovering
            ? `circle(${SPOTLIGHT_RADIUS}px at ${pointer.x}px ${pointer.y}px)`
            : 'circle(0px at 0 0)',
          transition: 'opacity 160ms ease-out'
        }}
      >
        <div
          className="absolute inset-0 flex flex-col justify-evenly select-none overflow-hidden"
          style={{
            WebkitMaskImage: revealLayer.mask,
            maskImage: revealLayer.mask
          }}
        >
          {Array.from({ length: revealLayer.rows }).map((_, index) => (
            <p
              key={`${revealLayer.id}-line-${index}`}
              className={revealLayer.textClassName}
              style={{
                color: revealLayer.textColor,
                fontSize: revealLayer.textStyle.fontSize,
                letterSpacing: revealLayer.textStyle.letterSpacing,
                transform: index % 2 === 0 ? 'translateX(0)' : `translateX(${revealLayer.textStyle.oddOffset})`
              }}
            >
              {revealLayer.line}
            </p>
          ))}
        </div>
        {revealLayer.id === 'layer2' && (
          <div className="absolute inset-0 font-serif flex flex-col items-center justify-center text-center">
            <div className="base-container relative z-10">
              <div className="rounded-2xl p-8 -translate-y-6">
                <h2
                  className="text-2xl md:text-4xl font-bold"
                  style={{
                    color: '#FBF7F5'
                  }}
                >
                  Hello 👋，I&apos;m Wush
                </h2>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomeHeroSpotlight;
