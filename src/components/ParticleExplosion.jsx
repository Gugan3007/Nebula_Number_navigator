import { useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * ParticleExplosion Component
 * Programmatic SVG particle system that fires on correct answers.
 * 
 * Generates particles that:
 * - Burst outward from center with random velocities
 * - Use spring physics for natural deceleration
 * - Fade out gradually
 * - Include multiple shapes (circles, stars, diamonds)
 * - Color-matched to the current theme
 */

const PARTICLE_COLORS = [
    '#22d3ee', // cyan
    '#e879f9', // magenta
    '#a3e635', // lime
    '#fbbf24', // amber
    '#fb7185', // rose
    '#67e8f9', // light cyan
    '#c084fc', // purple
];

// Generate random particles (Burst + Rain)
function generateParticles(count = 60) {
    return Array.from({ length: count }, (_, i) => {
        const isRain = i > count * 0.6; // 40% burst, 60% rain
        const angle = (Math.PI * 2 * i) / (count * 0.6) + (Math.random() - 0.5) * 0.5;
        const velocity = 100 + Math.random() * 250;
        const size = 6 + Math.random() * 8;

        return {
            id: i,
            isRain,
            x: isRain ? (Math.random() * 100 - 50) + "vw" : Math.cos(angle) * velocity,
            y: isRain ? -150 : Math.sin(angle) * velocity,
            targetY: isRain ? window.innerHeight + 100 : Math.sin(angle) * velocity * 1.5 + 200, // add gravity
            rotation: Math.random() * 720 - 360,
            size,
            color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
            shape: ['circle', 'star', 'diamond', 'triangle', 'heart'][Math.floor(Math.random() * 5)],
            delay: isRain ? Math.random() * 0.5 : Math.random() * 0.1,
            duration: isRain ? 2 + Math.random() : 0.8 + Math.random() * 0.6,
        };
    });
}

// Particle shape SVGs
function ParticleShape({ shape, size, color }) {
    if (shape === 'star') {
        return (
            <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
        );
    }
    if (shape === 'diamond') {
        return (
            <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ transform: 'rotate(45deg)' }}>
                <rect x="4" y="4" width="16" height="16" rx="2" />
            </svg>
        );
    }
    if (shape === 'triangle') {
        return (
            <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
                <path d="M12 2L2 22h20L12 2z" />
            </svg>
        );
    }
    if (shape === 'heart') {
        return (
            <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
        );
    }
    // circle
    return (
        <div
            style={{
                width: size,
                height: size,
                borderRadius: '50%',
                background: color,
            }}
        />
    );
}

export default function ParticleExplosion({ isActive, onComplete }) {
    const particles = useMemo(() => (isActive ? generateParticles(80) : []), [isActive]);

    return (
        <AnimatePresence onExitComplete={onComplete}>
            {isActive && (
                <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center">
                    {particles.map((particle) => (
                        <motion.div
                            key={particle.id}
                            className="absolute"
                            style={{
                                top: particle.isRain ? 0 : '50%',
                                left: particle.isRain ? '50%' : '50%'
                            }}
                            initial={{
                                x: particle.isRain ? particle.x : 0,
                                y: particle.isRain ? -50 : 0,
                                scale: 0,
                                rotate: 0,
                                opacity: 1,
                            }}
                            animate={{
                                x: particle.isRain ? particle.x : particle.x,
                                y: particle.isRain ? '110vh' : particle.y + 200, // add gravity to burst too
                                scale: [0, 1.2, 0.8],
                                rotate: particle.rotation,
                                opacity: [1, 1, 0],
                            }}
                            transition={{
                                duration: particle.duration,
                                delay: particle.delay,
                                ease: particle.isRain ? 'linear' : [0.23, 1, 0.32, 1],
                            }}
                        >
                            <ParticleShape
                                shape={particle.shape}
                                size={particle.size}
                                color={particle.color}
                            />
                        </motion.div>
                    ))}

                    {/* Central ring shockwave */}
                    <motion.div
                        className="absolute rounded-full border-4 border-white opacity-0"
                        style={{ width: 10, height: 10 }}
                        animate={{
                            width: [10, 500],
                            height: [10, 500],
                            opacity: [0.8, 0],
                            borderWidth: [4, 0],
                        }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                    />
                </div>
            )}
        </AnimatePresence>
    );
}
