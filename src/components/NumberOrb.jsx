import { motion } from 'framer-motion';

/**
 * NumberOrb Component
 * A draggable "Energy Orb" containing a number answer.
 * 
 * Framer Motion Features Used:
 * - `drag`: Enables full 2D drag gesture
 * - `dragConstraints`: Limits drag area (parent ref)
 * - `dragElastic`: Provides a rubber-band feel when dragging beyond limits
 * - `dragSnapToOrigin`: Snaps back to original position on release
 * - `whileHover` / `whileTap`: Interactive micro-states
 * - `layout`: Smooth layout transitions when elements reorder
 * 
 * ASD Considerations:
 * - Color coding matches the equation slot color for visual connection
 * - Large touch targets (min 64px)
 * - Gentle animations, no abrupt movements
 * - Clear visual feedback on interaction
 */

const ORB_COLORS = {
    cyan: {
        bg: 'linear-gradient(135deg, rgba(34, 211, 238, 0.25), rgba(34, 211, 238, 0.08))',
        border: '#22d3ee',
        text: '#22d3ee',
        glow: 'rgba(34, 211, 238, 0.4)',
        particle: '#22d3ee',
    },
    magenta: {
        bg: 'linear-gradient(135deg, rgba(232, 121, 249, 0.25), rgba(232, 121, 249, 0.08))',
        border: '#e879f9',
        text: '#e879f9',
        glow: 'rgba(232, 121, 249, 0.4)',
        particle: '#e879f9',
    },
    lime: {
        bg: 'linear-gradient(135deg, rgba(163, 230, 53, 0.25), rgba(163, 230, 53, 0.08))',
        border: '#a3e635',
        text: '#a3e635',
        glow: 'rgba(163, 230, 53, 0.4)',
        particle: '#a3e635',
    },
    amber: {
        bg: 'linear-gradient(135deg, rgba(251, 191, 36, 0.25), rgba(251, 191, 36, 0.08))',
        border: '#fbbf24',
        text: '#fbbf24',
        glow: 'rgba(251, 191, 36, 0.4)',
        particle: '#fbbf24',
    },
    rose: {
        bg: 'linear-gradient(135deg, rgba(251, 113, 133, 0.25), rgba(251, 113, 133, 0.08))',
        border: '#fb7185',
        text: '#fb7185',
        glow: 'rgba(251, 113, 133, 0.4)',
        particle: '#fb7185',
    },
};

// Stagger variant for the orbs container  
export const orbContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.6,
        },
    },
    exit: {
        opacity: 0,
        transition: {
            staggerChildren: 0.08,
            staggerDirection: -1,
        },
    },
};

// Individual orb entrance variant — springs in from below with rotation
export const orbVariants = {
    hidden: {
        y: 80,
        opacity: 0,
        scale: 0.5,
        rotate: -15,
    },
    visible: {
        y: 0,
        opacity: 1,
        scale: 1,
        rotate: 0,
        transition: {
            type: 'spring',
            stiffness: 260,
            damping: 20,
        },
    },
    exit: {
        y: 60,
        opacity: 0,
        scale: 0.5,
        transition: { duration: 0.3 },
    },
};

// Shake animation for wrong answers — gentle elastic wobble
const shakeVariants = {
    shake: {
        x: [0, -12, 12, -8, 8, -4, 4, 0],
        transition: {
            duration: 0.6,
            ease: 'easeOut',
        },
    },
};

export default function NumberOrb({
    number,
    color = 'cyan',
    isCorrect,
    onDragEnd,
    isWrong,
    dragConstraints,
    index,
}) {
    const orbColor = ORB_COLORS[color] || ORB_COLORS.cyan;

    return (
        <motion.div
            className="relative cursor-grab active:cursor-grabbing"
            variants={orbVariants}
            layout
        >
            {/* Outer glow ring */}
            <motion.div
                className="absolute -inset-3 rounded-full opacity-50"
                style={{
                    background: `radial-gradient(circle, ${orbColor.glow} 0%, transparent 70%)`,
                }}
                animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: index * 0.3,
                }}
            />

            {/* Draggable orb */}
            <motion.div
                className="relative w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center
                    backdrop-blur-xl select-none touch-none"
                style={{
                    background: orbColor.bg,
                    border: `2px solid ${orbColor.border}`,
                    boxShadow: `0 0 20px ${orbColor.glow}, inset 0 0 15px ${orbColor.glow}`,
                }}
                drag
                dragConstraints={dragConstraints}
                dragElastic={0.15}
                dragSnapToOrigin
                dragMomentum={false}
                onDragEnd={(event, info) => onDragEnd?.(event, info, number)}
                whileHover={{
                    scale: 1.12,
                    boxShadow: `0 0 35px ${orbColor.glow}, inset 0 0 20px ${orbColor.glow}`,
                }}
                whileTap={{
                    scale: 0.95,
                    boxShadow: `0 0 45px ${orbColor.glow}, inset 0 0 25px ${orbColor.glow}`,
                }}
                // If wrong, apply shake animation
                animate={isWrong ? 'shake' : undefined}
                variants={shakeVariants}
                role="button"
                aria-label={`Number ${number}. Drag to answer slot.`}
                tabIndex={0}
                id={`orb-${number}-${index}`}
            >
                {/* Inner shimmer ring */}
                <motion.div
                    className="absolute inset-1 rounded-full"
                    style={{
                        border: `1px solid ${orbColor.border}`,
                        opacity: 0.3,
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                />

                {/* Number text */}
                <span
                    className="text-2xl md:text-3xl font-bold relative z-10 drop-shadow-lg"
                    style={{ color: orbColor.text, textShadow: `0 0 10px ${orbColor.glow}` }}
                >
                    {number}
                </span>
            </motion.div>
        </motion.div>
    );
}
