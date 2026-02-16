/**
 * ParallaxStarfield — ULTIMATE Interactive Background
 * 
 * Layers (bottom to top):
 *   1. Nebula clouds (pulsing gradient blobs)
 *   2. Far stars (tiny, slow twinkle)
 *   3. Mid stars (medium, brighter)
 *   4. RAIN STREAKS (visible vertical falling lines)
 *   5. Near stars (big, bright, fast twinkle)
 *   6. SHOOTING STARS (periodic diagonal streaks)
 *   7. MOUSE GLOW (interactive radial light follows cursor)
 *   8. Warp overlay
 * 
 * All effects use CSS animations for zero-lag performance.
 * Mouse glow uses framer-motion for smooth cursor tracking.
 */

import { useMemo } from 'react';
import { motion, useTransform } from 'framer-motion';

export default function ParallaxStarfield({ mouseX, mouseY, isWarpSpeed = false }) {
    // ─── Mouse glow position derived from parallax hooks ─── //
    const glowX = useTransform(mouseX, [-1, 1], [20, 80]);
    const glowY = useTransform(mouseY, [-1, 1], [20, 80]);
    const glowBg = useTransform(
        [glowX, glowY],
        ([x, y]) => `radial-gradient(circle 220px at ${x}% ${y}%, rgba(34, 211, 238, 0.05) 0%, transparent 70%)`
    );

    // ─── Background Stars ─── //
    const stars = useMemo(() => ({
        far: Array.from({ length: 40 }, () => ({
            x: Math.random() * 100, y: Math.random() * 100,
            size: Math.random() * 1.5 + 0.5,
            opacity: Math.random() * 0.4 + 0.1,
            dur: (Math.random() * 4 + 3).toFixed(1),
            delay: (Math.random() * 5).toFixed(1),
        })),
        mid: Array.from({ length: 25 }, () => ({
            x: Math.random() * 100, y: Math.random() * 100,
            size: Math.random() * 2 + 1,
            opacity: Math.random() * 0.4 + 0.3,
            dur: (Math.random() * 3 + 2).toFixed(1),
            delay: (Math.random() * 4).toFixed(1),
        })),
        near: Array.from({ length: 12 }, () => ({
            x: Math.random() * 100, y: Math.random() * 100,
            size: Math.random() * 3 + 2,
            opacity: Math.random() * 0.3 + 0.6,
            dur: (Math.random() * 2 + 1.5).toFixed(1),
            delay: (Math.random() * 3).toFixed(1),
            hue: Math.random() > 0.6 ? '190, 100%, 80%' : '0, 0%, 100%', // some cyan tinted
        })),
    }), []);

    // ─── Rain Streaks ─── //
    const rainStreaks = useMemo(() =>
        Array.from({ length: 50 }, () => ({
            x: Math.random() * 100,
            width: Math.random() * 1.5 + 0.8,
            height: Math.random() * 80 + 40,
            opacity: Math.random() * 0.18 + 0.08,
            dur: (Math.random() * 3 + 1.5).toFixed(1),
            delay: (Math.random() * 5).toFixed(1),
            isCyan: Math.random() > 0.6,
        }))
        , []);

    // ─── Shooting Stars (3 periodic ones) ─── //
    const shootingStars = useMemo(() =>
        Array.from({ length: 4 }, (_, i) => ({
            top: Math.random() * 40 + 5,
            left: Math.random() * 30,
            angle: Math.random() * 20 + 15,
            duration: (Math.random() * 2 + 1.5).toFixed(1),
            delay: (Math.random() * 12 + 4 + i * 5).toFixed(1),
            length: Math.random() * 80 + 60,
        }))
        , []);

    // ─── Feature Stars (bright, pulsing) ─── //
    const featureStars = useMemo(() => [
        { x: 15, y: 12, size: 5, color: '#22d3ee', delay: '0s' },
        { x: 82, y: 25, size: 4, color: '#e879f9', delay: '1s' },
        { x: 45, y: 8, size: 6, color: '#fbbf24', delay: '2s' },
        { x: 70, y: 65, size: 4, color: '#a3e635', delay: '0.5s' },
        { x: 25, y: 78, size: 5, color: '#67e8f9', delay: '1.5s' },
        { x: 90, y: 85, size: 4, color: '#fb7185', delay: '2.5s' },
    ], []);

    // ─── Parallax offsets ─── //
    const farX = useTransform(mouseX, [-1, 1], [-6, 6]);
    const farY = useTransform(mouseY, [-1, 1], [-6, 6]);
    const midX = useTransform(mouseX, [-1, 1], [-14, 14]);
    const midY = useTransform(mouseY, [-1, 1], [-14, 14]);
    const nearX = useTransform(mouseX, [-1, 1], [-28, 28]);
    const nearY = useTransform(mouseY, [-1, 1], [-28, 28]);

    return (
        <div
            className="fixed inset-0 overflow-hidden pointer-events-none"
            aria-hidden="true"
        >
            {/* ═══════ 0. SCI-FI GRID ═══════ */}
            <div className="grid-overlay" />

            {/* ═══════ 1. NEBULA CLOUDS ═══════ */}
            <div className="absolute inset-0">
                <div className="absolute nebula-cloud" style={{
                    left: '10%', top: '15%', width: 400, height: 400,
                    background: 'radial-gradient(circle, rgba(34, 211, 238, 0.06) 0%, transparent 65%)',
                    filter: 'blur(30px)',
                }} />
                <div className="absolute nebula-cloud" style={{
                    left: '65%', top: '50%', width: 350, height: 350,
                    background: 'radial-gradient(circle, rgba(232, 121, 249, 0.05) 0%, transparent 65%)',
                    filter: 'blur(30px)', animationDelay: '3s',
                }} />
                <div className="absolute nebula-cloud" style={{
                    left: '40%', top: '70%', width: 300, height: 300,
                    background: 'radial-gradient(circle, rgba(163, 230, 53, 0.04) 0%, transparent 65%)',
                    filter: 'blur(30px)', animationDelay: '6s',
                }} />
                <div className="absolute nebula-cloud" style={{
                    left: '80%', top: '10%', width: 250, height: 250,
                    background: 'radial-gradient(circle, rgba(251, 191, 36, 0.04) 0%, transparent 65%)',
                    filter: 'blur(25px)', animationDelay: '9s',
                }} />
            </div>

            {/* ═══════ 2. FAR STARS ═══════ */}
            <motion.div className="absolute inset-0" style={{ x: farX, y: farY }}>
                {stars.far.map((s, i) => (
                    <div key={`f${i}`} className="absolute rounded-full" style={{
                        left: `${s.x}%`, top: `${s.y}%`,
                        width: s.size, height: s.size,
                        backgroundColor: 'white',
                        opacity: s.opacity,
                        animation: `twinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
                    }} />
                ))}
            </motion.div>

            {/* ═══════ 3. MID STARS ═══════ */}
            <motion.div className="absolute inset-0" style={{ x: midX, y: midY }}>
                {stars.mid.map((s, i) => (
                    <div key={`m${i}`} className="absolute rounded-full" style={{
                        left: `${s.x}%`, top: `${s.y}%`,
                        width: s.size, height: s.size,
                        backgroundColor: 'white',
                        opacity: s.opacity,
                        boxShadow: `0 0 ${s.size + 1}px rgba(255,255,255,0.25)`,
                        animation: `twinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
                    }} />
                ))}
            </motion.div>

            {/* ═══════ 4. RAIN STREAKS ═══════ */}
            <div className="absolute inset-0">
                {rainStreaks.map((r, i) => (
                    <div key={`rain-${i}`} className="rain-streak" style={{
                        left: `${r.x}%`,
                        width: isWarpSpeed ? r.width * 2 : r.width,
                        height: isWarpSpeed ? r.height * 2 : r.height,
                        opacity: isWarpSpeed ? r.opacity * 3 : r.opacity,
                        background: `linear-gradient(to bottom, transparent 0%, ${r.isCyan ? 'rgba(103, 232, 249, 0.7)' : 'rgba(255, 255, 255, 0.5)'
                            } 30%, ${r.isCyan ? 'rgba(103, 232, 249, 0.7)' : 'rgba(255, 255, 255, 0.5)'
                            } 70%, transparent 100%)`,
                        animationDuration: isWarpSpeed ? `${(parseFloat(r.dur) * 0.3).toFixed(1)}s` : `${r.dur}s`,
                        animationDelay: `${r.delay}s`,
                        transition: 'height 0.5s, width 0.5s, opacity 0.5s',
                    }} />
                ))}
            </div>

            {/* ═══════ 5. NEAR STARS (with glow halos) ═══════ */}
            <motion.div className="absolute inset-0" style={{ x: nearX, y: nearY }}>
                {stars.near.map((s, i) => (
                    <div key={`n${i}`} className="absolute rounded-full" style={{
                        left: `${s.x}%`, top: `${s.y}%`,
                        width: s.size, height: s.size,
                        backgroundColor: `hsl(${s.hue})`,
                        opacity: s.opacity,
                        boxShadow: `0 0 ${s.size * 2}px hsla(${s.hue}, 0.4), 0 0 ${s.size * 4}px hsla(${s.hue}, 0.15)`,
                        animation: `twinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
                    }} />
                ))}
            </motion.div>

            {/* ═══════ 6. SHOOTING STARS ═══════ */}
            {shootingStars.map((ss, i) => (
                <div key={`shoot-${i}`} className="shooting-star" style={{
                    top: `${ss.top}%`,
                    left: `${ss.left}%`,
                    width: ss.length,
                    transform: `rotate(${ss.angle}deg)`,
                    animationDuration: `${ss.duration}s`,
                    animationDelay: `${ss.delay}s`,
                }} />
            ))}

            {/* ═══════ 7. MOUSE GLOW (Interactive) ═══════ */}
            <motion.div className="absolute inset-0 pointer-events-none" style={{
                background: glowBg,
            }} />

            {/* ═══════ 8. FEATURE STARS (bright pulsing) ═══════ */}
            {featureStars.map((fs, i) => (
                <div key={`fs-${i}`} className="feature-star" style={{
                    left: `${fs.x}%`, top: `${fs.y}%`,
                    width: fs.size, height: fs.size,
                    backgroundColor: fs.color,
                    color: fs.color,
                    animationDelay: fs.delay,
                }} />
            ))}

            {/* ═══════ 9. WARP OVERLAY ═══════ */}
            <div className="absolute inset-0 transition-opacity duration-500" style={{
                opacity: isWarpSpeed ? 1 : 0,
                background: `
                    radial-gradient(ellipse at 50% 0%, rgba(34, 211, 238, 0.06) 0%, transparent 40%),
                    radial-gradient(ellipse at 50% 100%, rgba(34, 211, 238, 0.1) 0%, transparent 40%)
                `,
            }} />
        </div>
    );
}
