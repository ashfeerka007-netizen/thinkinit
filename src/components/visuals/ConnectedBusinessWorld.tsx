import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface BusinessNode {
  id: string;
  label: string;
  x: number;
  y: number;
  href: string;
  svgPath: string;
}

const BUSINESS_NODES: BusinessNode[] = [
  {
    id: 'fitness',
    label: 'Fitness Centres',
    x: 140,
    y: 72,
    href: '/products/gym-management-software/',
    svgPath: 'M6 10h2v4H6zm10 0h2v4h-2zM8 11.2h8v1.6H8zM4 10.8h2v2.4H4zm14 0h2v2.4h-2z',
  },
  {
    id: 'laundry',
    label: 'Laundry',
    x: 380,
    y: 44,
    href: '/products/laundry-management-software/',
    svgPath:
      'M6 5h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm6 4.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
  },
  {
    id: 'salons',
    label: 'Salons & Barbers',
    x: 620,
    y: 72,
    href: '/products/salon-queue-management-software/',
    svgPath:
      'M8 5h8a2 2 0 0 1 2 2v7a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V7a2 2 0 0 1 2-2zm2 14h4v1.5h-4z',
  },
  {
    id: 'hospitality',
    label: 'Resorts & Homestays',
    x: 102,
    y: 218,
    href: '/services/resort-homestay-website-development/',
    svgPath: 'M12 4.5 3.5 11.5h2.2V19h12.6v-7.5h2.2L12 4.5zm-2 13v-4h4v4h-4z',
  },
  {
    id: 'retail',
    label: 'Retail Businesses',
    x: 658,
    y: 218,
    href: '/services/business-management-software/',
    svgPath:
      'M4.5 7.5 6 4.5h12l1.5 3v2a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2v-2zm2 5h11V19h-11v-6.5z',
  },
  {
    id: 'accounting',
    label: 'Accounting & Finance',
    x: 215,
    y: 316,
    href: '/services/accounting-software-development/',
    svgPath: 'M5 5h14v14H5V5zm3 3v8h2.2V8H8zm3.8 3v5H14v-5h-2.2zm3.8-2v7h2.2V9h-2.2z',
  },
  {
    id: 'delivery',
    label: 'Delivery & Logistics',
    x: 545,
    y: 316,
    href: '/services/delivery-management-software/',
    svgPath:
      'M12 3.5 4.5 7.5v9l7.5 4 7.5-4v-9L12 3.5zm0 2.1 5.2 2.8-5.2 2.8-5.2-2.8L12 5.6zm-6 4.2 5.2 2.8v5.6L6 15.4V9.8zm12 0v5.6l-5.2 2.8v-5.6l5.2-2.8z',
  },
];

const STAGES = [
  {
    id: 0,
    tag: '01 · Understand',
    caption: 'Listening to everyday business challenges.',
  },
  {
    id: 1,
    tag: '02 · Integrate',
    caption: 'Connecting workflows into simple, unified digital systems.',
  },
  {
    id: 2,
    tag: '03 · Elevate',
    caption: 'Empowering businesses to operate clearly and grow forward.',
  },
];

const CENTER_X = 380;
const CENTER_Y = 186;

export const ConnectedBusinessWorld: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [stage, setStage] = useState<number>(0);

  // 8-second storytelling sequence: Stage 0 (0-2.4s), Stage 1 (2.4-5.2s), Stage 2 (5.2-8.0s)
  useEffect(() => {
    if (shouldReduceMotion) {
      setStage(2);
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout>;
    const runCycle = () => {
      setStage(0);
      timeoutId = setTimeout(() => {
        setStage(1);
        timeoutId = setTimeout(() => {
          setStage(2);
          timeoutId = setTimeout(runCycle, 2800);
        }, 2800);
      }, 2400);
    };

    runCycle();
    return () => clearTimeout(timeoutId);
  }, [shouldReduceMotion]);

  const currentStage = STAGES[stage] ?? STAGES[0]!;

  return (
    <div className="w-full" data-testid="connected-business-world" data-stage={stage}>
      {/* Interactive Stage Progress Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3 px-1">
        <div
          className="flex flex-wrap items-center gap-1.5 shrink-0"
          role="tablist"
          aria-label="Storytelling stages"
        >
          {STAGES.map((s) => {
            const active = stage === s.id;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStage(s.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors duration-200 cursor-pointer ${active
                  ? 'bg-graphite text-white'
                  : 'bg-white/85 text-secondary-text border border-border-corporate hover:text-graphite'
                  }`}
              >
                {s.tag}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-secondary-text" aria-live="polite">
          {currentStage.caption}
        </p>
      </div>

      {/* Connected Business World Canvas */}
      <div className="relative rounded-xl border border-border-corporate bg-white/90 overflow-hidden shadow-xs">
        <svg
          viewBox="0 0 760 368"
          className="w-full h-auto block"
          role="img"
          aria-label="Connected Business World — ThinkinIT connecting fitness centres, laundries, salons, hospitality, retail, accounting, and delivery businesses"
        >
          {/* Subtle Concentric Orbit Rings */}
          <motion.circle
            cx={CENTER_X}
            cy={CENTER_Y}
            r="105"
            fill="none"
            stroke="#E4E1F0"
            strokeWidth="1"
            strokeDasharray="4 4"
            animate={
              shouldReduceMotion
                ? undefined
                : { rotate: stage >= 1 ? 360 : 0 }
            }
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: `${CENTER_X}px ${CENTER_Y}px` }}
          />
          <circle
            cx={CENTER_X}
            cy={CENTER_Y}
            r="175"
            fill="none"
            stroke="#ECE9F7"
            strokeWidth="1"
          />

          {/* Connection Paths from Each Business Node to ThinkinIT Core */}
          {BUSINESS_NODES.map((node, index) => {
            const d = `M ${node.x} ${node.y} Q ${(node.x + CENTER_X) / 2} ${node.y < CENTER_Y ? node.y + 30 : node.y - 30
              } ${CENTER_X} ${CENTER_Y}`;
            const isConnected = stage >= 1;
            const isElevated = stage === 2;

            return (
              <g key={`link-${node.id}`}>
                <path d={d} fill="none" stroke="#E4E1F0" strokeWidth="1.25" />
                <motion.path
                  d={d}
                  fill="none"
                  stroke={isElevated ? '#7C5CFC' : '#0C1638'}
                  strokeWidth={isElevated ? '2' : '1.5'}
                  strokeLinecap="round"
                  initial={{ pathLength: shouldReduceMotion ? 1 : 0.15, opacity: 0.25 }}
                  animate={{
                    pathLength: isConnected ? 1 : 0.22,
                    opacity: isConnected ? (isElevated ? 0.92 : 0.68) : 0.3,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.85,
                    delay: shouldReduceMotion ? 0 : index * 0.08,
                    ease: 'easeInOut',
                  }}
                />
                {isElevated && (
                  <circle
                    cx={(node.x + CENTER_X) / 2}
                    cy={(node.y + CENTER_Y) / 2 + (node.y < CENTER_Y ? 15 : -15)}
                    r="3.5"
                    fill="#F5B921"
                  />
                )}
              </g>
            );
          })}

          {/* Central ThinkinIT Hub */}
          <motion.g
            animate={{
              scale: shouldReduceMotion ? 1 : stage === 2 ? 1.05 : stage === 1 ? 1.01 : 0.98,
            }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{ transformOrigin: `${CENTER_X}px ${CENTER_Y}px` }}
          >
            <circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r="48"
              fill={stage === 2 ? '#F4F2FB' : '#F9F8FD'}
              stroke={stage >= 1 ? '#7C5CFC' : '#E4E1F0'}
              strokeWidth="1.5"
            />
            <circle cx={CENTER_X} cy={CENTER_Y} r="36" fill="#0C1638" />
            <text
              x={CENTER_X}
              y={CENTER_Y - 2}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="12"
              fontWeight="700"
              fontFamily="Sora, sans-serif"
            >
              ThinkinIT
            </text>
            <text
              x={CENTER_X}
              y={CENTER_Y + 13}
              textAnchor="middle"
              fill={stage === 2 ? '#F5B921' : '#D4CEF6'}
              fontSize="7.5"
              fontWeight="600"
              letterSpacing="0.8"
              fontFamily="Sora, sans-serif"
            >
              {stage === 0 ? 'UNDERSTAND' : stage === 1 ? 'INTEGRATE' : 'ELEVATE'}
            </text>
          </motion.g>

          {/* 7 Industry Nodes */}
          {BUSINESS_NODES.map((node, idx) => {
            const isActive = stage >= 1;
            const isElevated = stage === 2;

            return (
              <a key={node.id} href={node.href} className="group focus:outline-none">
                <motion.g
                  animate={{
                    y: shouldReduceMotion ? 0 : isElevated ? -3 : stage === 0 ? [0, -2, 0] : 0,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 1.4,
                    delay: shouldReduceMotion ? 0 : idx * 0.1,
                    repeat: stage === 0 && !shouldReduceMotion ? Infinity : 0,
                    ease: 'easeInOut',
                  }}
                >
                  <rect
                    x={node.x - 86}
                    y={node.y - 24}
                    width="172"
                    height="48"
                    rx="10"
                    fill="#FFFFFF"
                    stroke={isElevated ? '#7C5CFC' : isActive ? '#D1CBEB' : '#E4E1F0'}
                    strokeWidth={isElevated ? '1.3' : '1'}
                  />
                  <rect
                    x={node.x - 76}
                    y={node.y - 14}
                    width="28"
                    height="28"
                    rx="6"
                    fill={isElevated ? '#F4F2FB' : '#F9F8FD'}
                  />
                  <g transform={`translate(${node.x - 74}, ${node.y - 12})`}>
                    <path d={node.svgPath} fill={isElevated ? '#7C5CFC' : '#0C1638'} />
                  </g>
                  <text
                    x={node.x - 40}
                    y={node.y + 3.5}
                    fill="#0C1638"
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="Sora, sans-serif"
                  >
                    {node.label}
                  </text>
                </motion.g>
              </a>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
