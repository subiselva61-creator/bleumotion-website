import { cn } from "@/lib/utils"
import Glow from "@/components/ui/glow"

interface BrandVisualProps {
  className?: string
}

/**
 * Decorative Launch-UI-style chart accent using brand blue/cyan.
 * Visual only — not a data claim.
 */
export default function BrandVisual({ className }: BrandVisualProps) {
  return (
    <div className={cn("relative mx-auto w-full max-w-3xl pt-8", className)}>
      <div className="surface-card relative overflow-hidden p-6 sm:p-8">
        <svg
          viewBox="0 0 640 220"
          className="text-brand h-auto w-full"
          role="img"
          aria-label="Abstract market connectivity illustration"
        >
          <defs>
            <linearGradient id="brandLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.3" />
              <stop offset="50%" stopColor="var(--brand-foreground)" />
              <stop offset="100%" stopColor="var(--brand)" stopOpacity="0.5" />
            </linearGradient>
            <linearGradient id="brandBar" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="var(--brand)" />
              <stop offset="100%" stopColor="var(--brand-foreground)" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Grid */}
          {[40, 80, 120, 160].map((y) => (
            <line
              key={y}
              x1="24"
              x2="616"
              y1={y}
              y2={y}
              stroke="currentColor"
              strokeOpacity="0.12"
              strokeWidth="1"
            />
          ))}

          {/* Bars */}
          {[
            [48, 110],
            [108, 70],
            [168, 130],
            [228, 55],
            [288, 95],
            [348, 40],
            [408, 85],
            [468, 60],
            [528, 100],
            [588, 50],
          ].map(([x, h], i) => (
            <rect
              key={i}
              x={x}
              y={180 - h}
              width="28"
              height={h}
              rx="6"
              fill="url(#brandBar)"
              opacity={0.55 + (i % 3) * 0.12}
            />
          ))}

          {/* Trend line */}
          <path
            d="M40 150 C 120 140, 160 90, 220 100 S 320 40, 400 70 S 520 30, 600 55"
            fill="none"
            stroke="url(#brandLine)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {[
            [40, 150],
            [220, 100],
            [400, 70],
            [600, 55],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="5"
              className="fill-brand-foreground stroke-background"
              strokeWidth="2"
            />
          ))}
        </svg>
      </div>
      <Glow
        variant="below"
        className="pointer-events-none scale-50 opacity-40"
      />
    </div>
  )
}
