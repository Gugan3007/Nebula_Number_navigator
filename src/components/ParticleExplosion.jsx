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

// Generate random particles
function generateParticles(count = 40) {
    return Array.from({ length: count }, (_, i) => {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const velocity = 80 + Math.random() * 200;
        const size = 4 + Math.random() * 10;

        return {
            id: i,
            x: Math.cos(angle) * velocity,
            y: Math.sin(angle) * velocity,
            rotation: Math.random() * 720 - 360,
            size,
            color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
            shape: ['circle', 'star', 'diamond'][Math.floor(Math.random() * 3)],
            delay: Math.random() * 0.15,
            duration: 0.8 + Math.random() * 0.6,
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
            <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
                <path d="M12 2L2 12l10 10 10-10L12 2z" />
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
    const particles = useMemo(() => (isActive ? generateParticles(45) : []), [isActive]);

    return (
        <AnimatePresence onExitComplete={onComplete}>
            {isActive && (
                <motion.div
                    className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, delay: 1.2 }}
                >
                    {particles.map((particle) => (
                        <motion.div
                            key={particle.id}
                            className="absolute"
                            initial={{
                                x: 0,
                                y: 0,
                                scale: 0,
                                rotate: 0,
                                opacity: 1,
                            }}
                            animate={{
                                x: particle.x,
                                y: particle.y,
                                scale: [0, 1.2, 0.8],
                                rotate: particle.rotation,
                                opacity: [1, 1, 0],
                            }}
                            transition={{
                                duration: particle.duration,
                                delay: particle.delay,
                                ease: [0.23, 1, 0.32, 1], // custom ease-out
                            }}
                        >
                            <ParticleShape
                                shape={particle.shape}
                                size={particle.size}
                                color={particle.color}
                            />
                        </motion.div>
                    ))}

                    {/* Central flash */}
                    <motion.div
                        className="absolute w-32 h-32 rounded-full"
                        style={{
                            background: 'radial-gradient(circle, rgba(255,255,255,0.6) 0%, rgba(34,211,238,0.3) 40%, transparent 70%)',
                        }}
                        initial={{ scale: 0, opacity: 1 }}
                        animate={{ scale: [0, 3, 4], opacity: [1, 0.6, 0] }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
