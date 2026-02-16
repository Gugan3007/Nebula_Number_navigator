import { motion } from 'framer-motion';

/**
 * EquationDisplay Component
 * Shows the math equation in a visually clear, ASD-friendly format.
 * 
 * Features:
 * - Large, rounded typography for readability
 * - Color-coded answer slot that matches the correct orb
 * - Glassmorphism panel styling
 * - Staggered entrance animation using framer-motion variants
 * - The answer slot pulses to draw attention
 */

// Staggered container — children animate in sequence
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.3,
        },
    },
};

// Each element springs in from below
const itemVariants = {
    hidden: { y: 40, opacity: 0, scale: 0.8 },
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

const COLOR_MAP = {
    cyan: { bg: 'rgba(34, 211, 238, 0.15)', border: '#22d3ee', text: '#22d3ee', shadow: 'rgba(34, 211, 238, 0.3)' },
    magenta: { bg: 'rgba(232, 121, 249, 0.15)', border: '#e879f9', text: '#e879f9', shadow: 'rgba(232, 121, 249, 0.3)' },
    lime: { bg: 'rgba(163, 230, 53, 0.15)', border: '#a3e635', text: '#a3e635', shadow: 'rgba(163, 230, 53, 0.3)' },
};

export default function EquationDisplay({ num1, num2, operator, answer, answerColor, isAnswered }) {
    const color = COLOR_MAP[answerColor] || COLOR_MAP.cyan;

    return (
        <motion.div
            className="glass-panel-strong px-8 py-6 flex items-center justify-center gap-3 md:gap-5"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Number 1 */}
            <motion.span
                className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg"
                variants={itemVariants}
            >
                {num1}
            </motion.span>

            {/* Operator */}
            <motion.span
                className="text-3xl md:text-5xl font-bold"
                style={{ color: color.text }}
                variants={itemVariants}
            >
                {operator}
            </motion.span>

            {/* Number 2 */}
            <motion.span
                className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg"
                variants={itemVariants}
            >
                {num2}
            </motion.span>

            {/* Equals */}
            <motion.span
                className="text-3xl md:text-5xl font-bold text-slate-400"
                variants={itemVariants}
            >
                =
            </motion.span>

            {/* Answer Slot */}
            <motion.div
                className="relative"
                variants={itemVariants}
            >
                {isAnswered ? (
                    <motion.span
                        className="text-4xl md:text-6xl font-bold"
                        style={{ color: color.text }}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                    >
                        {answer}
                    </motion.span>
                ) : (
                    <motion.div
                        className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center text-2xl font-bold"
                        style={{
                            background: color.bg,
                            border: `2px dashed ${color.border}`,
                            color: color.text,
                            boxShadow: `0 0 20px ${color.shadow}`,
                        }}
                        animate={{
                            boxShadow: [
                                `0 0 20px ${color.shadow}`,
                                `0 0 35px ${color.shadow}`,
                                `0 0 20px ${color.shadow}`,
                            ],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                        id="answer-drop-zone"
                    >
                        ?
                    </motion.div>
                )}
            </motion.div>
        </motion.div>
    );
}
