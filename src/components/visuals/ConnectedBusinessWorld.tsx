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
    x: 130,
    y: 72,
    href: '/products/gym-management-software/',
    // Isometric dumbbell / studio bar
    svgPath: 'M6 10h2v4H6zm10 0h2v4h-2zM8 11.2h8v1.6H8zM4 10.8h2v2.4H4zm14 0h2v2.4h-2z',
  },
  {
    id: 'laundry',
    label: 'Laundry',
    x: 360,
    y: 44,
    href: '/products/laundry-management-software/',
    // Architectural drum / garment care
    svgPath: 'M6 5h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm6 4.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
  },
  {
    id: 'salons',
    label: 'Salons & Barbers',
    x: 590,
    y: 72,
    href: '/products/salon-queue-management-software/',
    // Geometric styling / mirror frame
    svgPath: 'M8 5h8a2 2 0 0 1 2 2v7a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V7a2 2 0 0 1 2-2zm2 14h4v1.5h-4z',
  },
  {
    id: 'hospitality',
    label: 'Resorts & Homestays',
    x: 92,
    y: 224,
    href: '/services/resort-homestay-website-development/',
    // Architectural gable roof
    svgPath: 'M12 4.5 3.5 11.5h2.2V19h12.6v-7.5h2.2L12 4.5zm-2 13v-4h4v4h-4z',
  },
  {
    id: 'retail',
    label: 'Retail Businesses',
    x: 628,
    y: 224,
    href: '/services/business-management-software/',
    // Isometric storefront / counter
    svgPath: 'M4.5 7.5 6 4.5h12l1.5 3v2a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2v-2zm2 5h11V19h-11v-6.5z',
  },
  {
    id: 'accounting',
    label: 'Accounting & Finance',
    x: 205,
    y: 316,
    href: '/services/accounting-software-development/',
    // Structured ledger bars
    svgPath: 'M5 5h14v14H5V5zm3 3v8h2.2V8H8zm3.8 3v5H14v-5h-2.2zm3.8-2v7h2.2V9h-2.2z',
  },
  {
    id: 'delivery',
    label: 'Delivery & Logistics',
    x: 515,
    y: 316,
    href: '/services/delivery-management-software/',
    // Isometric parcel cube
    svgPath: 'M12 3.5 4.5 7.5v9l7.5 4 7.5-4v-9L12 3.5zm0 2.1 5.2 2.8-5.2 2.8-5.2-2.8L12 5.6zm-6 4.2 5.2 2.8v5.6L6 15.4V9.8zm12 0v5.6l-5.2 2.8v-5.6l5.2-2.8z',
  },
];

const STAGES = [
  {
    id: 0,
    tag: '01 · Understand',
    caption: 'Listening to everyday operational challenges across industries.',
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

const CENTER_X = 360;
const CENTER_Y = 186;

export const ConnectedBusinessWorld: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [stage, setStage] = useState<number>(0);

  // 8-second storytelling loop: Stage 0 (0-2.4s), Stage 1 (2.4-5.2s), Stage 2 (5.2-8.0s)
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
    <div className="mt-10 sm:mt-12">
      {/* Interactive Stage Progress Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 px-1">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Storytelling stages">
          {STAGES.map((s) => {
            const active = stage === s.id;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStage(s.id)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors duration-200 cursor-pointer ${
                  active
                    ? 'bg-graphite text-white'
                    : 'bg-white/80 text-secondary-text border border-border-corporate hover:text-graphite'
                }`}
              >
                {s.tag}
              </button>
            );
          })}
        </div>
        <p className="text-xs sm:text-sm text-secondary-text" aria-live="polite">
          {currentStage.caption}
        </p>
      </div>

      {/* Connected Business World Canvas */}
      <div className="relative rounded-xl border border-border-corporate bg-white/85 backdrop-blur-xs overflow-hidden shadow-xs">
        <svg
          viewBox="0 0 720 368"
          className="w-full h-auto block"
          role="img"
          aria-label="Connected Business World — ThinkinIT Technologies connecting fitness centres, laundries, salons, hospitality, retail, accounting, and delivery businesses"
        >
          {/* Subtle Concentric Orbit Rings */}
          <circle
            cx={CENTER_X}
            cy={CENTER_Y}
            r="105"
            fill="none"
            stroke="#E4E6ED"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <circle
            cx={CENTER_X}
            cy={CENTER_Y}
            r="175"
            fill="none"
            stroke="#EEF1F5"
            strokeWidth="1"
          />

          {/* Connection Paths from Each Business Node to ThinkinIT Core */}
          {BUSINESS_NODES.map((node, index) => {
            const d = `M ${node.x} ${node.y} Q ${(node.x + CENTER_X) / 2} ${
              node.y < CENTER_Y ? node.y + 30 : node.y - 30
            } ${CENTER_X} ${CENTER_Y}`;
            const isConnected = stage >= 1;
            const isElevated = stage === 2;

            return (
              <g key={`link-${node.id}`}>
                {/* Base Track */}
                <path d={d} fill="none" stroke="#E4E6ED" strokeWidth="1.25" />
                {/* Animated Integration Line */}
                <motion.path
                  d={d}
                  fill="none"
                  stroke={isElevated ? '#6254A4' : '#344054'}
                  strokeWidth={isElevated ? '1.8' : '1.4'}
                  strokeLinecap="round"
                  initial={{ pathLength: shouldReduceMotion ? 1 : 0, opacity: 0.2 }}
                  animate={{
                    pathLength: isConnected ? 1 : 0.15,
                    opacity: isConnected ? (isElevated ? 0.9 : 0.65) : 0.2,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.9,
                    delay: shouldReduceMotion ? 0 : index * 0.08,
                    ease: 'easeInOut',
                  }}
                />
              </g>
            );
          })}

          {/* Central ThinkinIT Hub */}
          <motion.g
            initial={{ scale: shouldReduceMotion ? 1 : 0.94 }}
            animate={{
              scale: stage === 2 ? 1.04 : stage === 1 ? 1.01 : 0.97,
            }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{ transformOrigin: `${CENTER_X}px ${CENTER_Y}px` }}
          >
            <circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r="48"
              fill={stage === 2 ? '#F3F1F8' : '#F8F9FC'}
              stroke={stage >= 1 ? '#6254A4' : '#E4E6ED'}
              strokeWidth="1.5"
            />
            <circle cx={CENTER_X} cy={CENTER_Y} r="36" fill="#121826" />
            <text
              x={CENTER_X}
              y={CENTER_Y - 2}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="12"
              fontWeight="600"
              fontFamily="Manrope, Inter, sans-serif"
            >
              ThinkinIT
            </text>
            <text
              x={CENTER_X}
              y={CENTER_Y + 13}
              textAnchor="middle"
              fill="#D0D5DD"
              fontSize="7.5"
              fontWeight="500"
              letterSpacing="0.8"
              fontFamily="Inter, sans-serif"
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
                  initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 8 }}
                  animate={{
                    opacity: 1,
                    y: isElevated ? -2 : 0,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.45,
                    delay: shouldReduceMotion ? 0 : idx * 0.07,
                  }}
                >
                  {/* Node Surface */}
                  <rect
                    x={node.x - 68}
                    y={node.y - 24}
                    width="136"
                    height="48"
                    rx="10"
                    fill="#FFFFFF"
                    stroke={isElevated ? '#6254A4' : isActive ? '#D0D5DD' : '#E4E6ED'}
                    strokeWidth={isElevated ? '1.3' : '1'}
                  />
                  {/* Architectural Glyph Container */}
                  <rect
                    x={node.x - 58}
                    y={node.y - 14}
                    width="28"
                    height="28"
                    rx="6"
                    fill={isElevated ? '#F3F1F8' : '#F8F9FC'}
                  />
                  <g transform={`translate(${node.x - 56}, ${node.y - 12})`}>
                    <path
                      d={node.svgPath}
                      fill={isElevated ? '#6254A4' : '#344054'}
                    />
                  </g>
                  {/* Industry Label */}
                  <text
                    x={node.x - 22}
                    y={node.y + 4}
                    fill="#121826"
                    fontSize="10.2"
                    fontWeight="600"
                    fontFamily="Inter, sans-serif"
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
