import { motion } from 'framer-motion';
import { Fuel, Star, Zap, Gauge, Rocket } from 'lucide-react';

/**
 * CockpitHUD Component
 * Diegetic-style heads-up display that looks like holographic projections.
 * 
 * Layout:
 * - Top-left: Score display
 * - Top-right: Level indicator
 * - Bottom-center: Fuel gauge (progress bar)
 * 
 * ASD Considerations:
 * - Anchored to screen edges to keep center clear
 * - Consistent positioning (no layout shifts)
 * - Large readable numbers
 * - Color-coded information
 */

const hudVariants = {
    hidden: { opacity: 0, y: -30, scale: 0.9 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            type: 'spring',
            stiffness: 200,
            damping: 25,
            delay: 0.2,
        },
    },
};

const fuelBarVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            type: 'spring',
            stiffness: 200,
            damping: 25,
            delay: 0.4,
        },
    },
};

export default function CockpitHUD({ score, level, progress, totalQuestions }) {
    const fuelPercent = (progress / totalQuestions) * 100;

    return (
        <>
            {/* ─── Top-left: Score ─── */}
            <motion.div
                className="fixed top-4 left-4 z-40 glass-panel px-4 py-3 flex items-center gap-3"
                variants={hudVariants}
                initial="hidden"
                animate="visible"
                id="hud-score"
            >
                <motion.div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                        background: 'rgba(251, 191, 36, 0.15)',
                        border: '1px solid rgba(251, 191, 36, 0.3)',
                    }}
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                    <Star className="w-5 h-5 text-amber-400" fill="currentColor" />
                </motion.div>
                <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">Score</p>
                    <motion.p
                        className="text-2xl font-bold text-amber-400 leading-none"
                        key={score}
                        initial={{ scale: 1.5, color: '#fef08a' }}
                        animate={{ scale: 1, color: '#fbbf24' }}
                        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                    >
                        {score}
                    </motion.p>
                </div>
            </motion.div>

            {/* ─── Top-right: Level ─── */}
            <motion.div
                className="fixed top-4 right-4 z-40 glass-panel px-4 py-3 flex items-center gap-3"
                variants={hudVariants}
                initial="hidden"
                animate="visible"
                id="hud-level"
            >
                <div className="text-right">
                    <p className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">Level</p>
                    <motion.p
                        className="text-2xl font-bold text-cyan-400 leading-none"
                        key={level}
                        initial={{ scale: 1.5 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                    >
                        {level}
                    </motion.p>
                </div>
                <motion.div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                        background: 'rgba(34, 211, 238, 0.15)',
                        border: '1px solid rgba(34, 211, 238, 0.3)',
                    }}
                >
                    <Rocket className="w-5 h-5 text-cyan-400" />
                </motion.div>
            </motion.div>

            {/* ─── Bottom: Fuel Gauge ─── */}
            <motion.div
                className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 glass-panel px-5 py-3 w-[90%] max-w-md"
                variants={fuelBarVariants}
                initial="hidden"
                animate="visible"
                id="hud-fuel"
            >
                <div className="flex items-center gap-3 mb-2">
                    <Fuel className="w-4 h-4 text-lime-400" />
                    <p className="text-[11px] uppercase tracking-wider text-slate-400 font-medium flex-1">
                        Warp Fuel
                    </p>
                    <span className="text-xs font-medium text-lime-400">
                        {progress}/{totalQuestions}
                    </span>
                </div>

                {/* Fuel bar track */}
                <div className="fuel-gauge-track h-3 w-full">
                    <motion.div
                        className="fuel-gauge-fill h-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${fuelPercent}%` }}
                        transition={{
                            type: 'spring',
                            stiffness: 80,
                            damping: 15,
                        }}
                    />
                </div>

                {/* Fuel status text */}
                <div className="flex items-center justify-between mt-1.5">
                    <div className="flex items-center gap-1">
                        <Zap className="w-3 h-3 text-cyan-400" />
                        <span className="text-[10px] text-slate-500">
                            {fuelPercent < 100 ? 'Charging...' : 'READY TO WARP!'}
                        </span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Gauge className="w-3 h-3 text-slate-500" />
                        <span className="text-[10px] text-slate-500">
                            {Math.round(fuelPercent)}%
                        </span>
                    </div>
                </div>
            </motion.div>
        </>
    );
}
