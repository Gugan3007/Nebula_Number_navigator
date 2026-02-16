import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Trophy } from 'lucide-react';

/**
 * LevelComplete Overlay
 * Displays when all questions in a level are answered correctly.
 * 
 * Framer Motion Features:
 * - AnimatePresence: handles mount/unmount transitions
 * - High-damping spring: smooth, satisfying entrance
 * - Staggered children: elements cascade in
 * - Scale + rotate for playful feel
 */

const overlayVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: 0.4 },
    },
    exit: {
        opacity: 0,
        transition: { duration: 0.3, delay: 0.2 },
    },
};

const cardVariants = {
    hidden: {
        scale: 0.5,
        opacity: 0,
        y: 60,
        rotate: -5,
    },
    visible: {
        scale: 1,
        opacity: 1,
        y: 0,
        rotate: 0,
        transition: {
            type: 'spring',
            stiffness: 200,
            damping: 18,   // High damping for smooth, satisfying settle
            mass: 1.2,
            staggerChildren: 0.1,
            delayChildren: 0.3,
        },
    },
    exit: {
        scale: 0.8,
        opacity: 0,
        y: -40,
        transition: { duration: 0.3 },
    },
};

const childVariants = {
    hidden: { y: 30, opacity: 0, scale: 0.8 },
    visible: {
        y: 0,
        opacity: 1,
        scale: 1,
        transition: {
            type: 'spring',
            stiffness: 300,
            damping: 20,
        },
    },
};

export default function LevelComplete({ isVisible, score, level, onNextLevel }) {
    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    variants={overlayVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                >
                    {/* Backdrop */}
                    <motion.div
                        className="absolute inset-0 bg-black/60 backdrop-blur-md"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    />

                    {/* Card */}
                    <motion.div
                        className="relative glass-panel-strong p-8 md:p-12 max-w-sm w-full text-center"
                        variants={cardVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        id="level-complete-card"
                    >
                        {/* Decorative glow */}
                        <div
                            className="absolute -inset-4 rounded-3xl opacity-30 blur-xl -z-10"
                            style={{
                                background: 'linear-gradient(135deg, #22d3ee, #e879f9, #a3e635)',
                            }}
                        />

                        {/* Trophy icon */}
                        <motion.div
                            className="mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-6"
                            style={{
                                background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.2), rgba(251, 191, 36, 0.05))',
                                border: '2px solid rgba(251, 191, 36, 0.4)',
                                boxShadow: '0 0 30px rgba(251, 191, 36, 0.3)',
                            }}
                            variants={childVariants}
                            animate={{
                                boxShadow: [
                                    '0 0 30px rgba(251, 191, 36, 0.3)',
                                    '0 0 50px rgba(251, 191, 36, 0.5)',
                                    '0 0 30px rgba(251, 191, 36, 0.3)',
                                ],
                            }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            <Trophy className="w-10 h-10 text-amber-400" fill="currentColor" />
                        </motion.div>

                        {/* Title */}
                        <motion.h2
                            className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-lime-400 bg-clip-text text-transparent mb-2"
                            variants={childVariants}
                        >
                            Amazing!
                        </motion.h2>

                        <motion.p
                            className="text-slate-400 text-lg mb-6"
                            variants={childVariants}
                        >
                            Level {level} Complete!
                        </motion.p>

                        {/* Score display */}
                        <motion.div
                            className="glass-panel px-6 py-4 mb-8 inline-flex items-center gap-3"
                            variants={childVariants}
                        >
                            <Sparkles className="w-5 h-5 text-amber-400" />
                            <span className="text-slate-300 text-sm">Total Score:</span>
                            <span className="text-2xl font-bold text-amber-400">{score}</span>
                        </motion.div>

                        {/* Next Level button with squish effect */}
                        <motion.button
                            className="w-full py-4 px-6 rounded-2xl font-bold text-lg text-white
                         flex items-center justify-center gap-3 cursor-pointer
                         transition-colors"
                            style={{
                                background: 'linear-gradient(135deg, #22d3ee, #0891b2)',
                                boxShadow: '0 0 25px rgba(34, 211, 238, 0.3)',
                            }}
                            variants={childVariants}
                            whileHover={{
                                scale: 1.03,
                                boxShadow: '0 0 40px rgba(34, 211, 238, 0.5)',
                            }}
                            whileTap={{ scale: 0.95 }}  // Squish on click
                            onClick={onNextLevel}
                            id="next-level-btn"
                        >
                            <span>Warp to Next Planet</span>
                            <ArrowRight className="w-5 h-5" />
                        </motion.button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
