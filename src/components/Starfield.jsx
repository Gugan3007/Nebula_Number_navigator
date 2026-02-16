import { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Starfield Background Component
 * Generates procedural stars with twinkling animation.
 * Each star has a randomized position, size, and animation delay
 * to create a natural-looking parallax starfield.
 */
export default function Starfield() {
    const stars = useMemo(() => {
        return Array.from({ length: 120 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 2.5 + 0.5,
            opacity: Math.random() * 0.5 + 0.3,
            duration: Math.random() * 4 + 2,
            delay: Math.random() * 5,
        }));
    }, []);

    // Nebula clouds — soft gradient blobs for atmosphere
    const nebulae = useMemo(() => [
        { x: '15%', y: '20%', color: 'rgba(34, 211, 238, 0.04)', size: 400 },
        { x: '75%', y: '60%', color: 'rgba(232, 121, 249, 0.04)', size: 350 },
        { x: '50%', y: '80%', color: 'rgba(163, 230, 53, 0.03)', size: 300 },
        { x: '85%', y: '15%', color: 'rgba(251, 191, 36, 0.03)', size: 250 },
    ], []);

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            {/* Nebula Clouds */}
            {nebulae.map((nebula, i) => (
                <motion.div
                    key={`nebula-${i}`}
                    className="absolute rounded-full"
                    style={{
                        left: nebula.x,
                        top: nebula.y,
                        width: nebula.size,
                        height: nebula.size,
                        background: `radial-gradient(circle, ${nebula.color} 0%, transparent 70%)`,
                        transform: 'translate(-50%, -50%)',
                    }}
                    animate={{
                        scale: [1, 1.15, 1],
                        opacity: [0.6, 1, 0.6],
                    }}
                    transition={{
                        duration: 8 + i * 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
            ))}

            {/* Stars */}
            {stars.map((star) => (
                <motion.div
                    key={star.id}
                    className="absolute rounded-full"
                    style={{
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        width: star.size,
                        height: star.size,
                        backgroundColor: 'white',
                    }}
                    animate={{
                        opacity: [star.opacity * 0.4, star.opacity, star.opacity * 0.4],
                        scale: [1, 1.3, 1],
                    }}
                    transition={{
                        duration: star.duration,
                        delay: star.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
            ))}
        </div>
    );
}
