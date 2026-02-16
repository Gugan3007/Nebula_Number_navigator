/**
 * EquationDisplay Component — Upgraded
 * 
 * Supports 3 display modes:
 *   FUEL_ENGINE:    Standard equation (3 + 5 = ?)
 *   CRACK_CODE:     Sequence (2, 4, ?, 8)
 *   BALANCE_CARGO:  Comparison (5 ? 3)
 * 
 * New Features:
 *   - Visual Math Dots: Small stars under numbers for Level 1
 *   - Sequence layout with commas
 *   - Comparison layout without equals sign
 */

import { motion } from 'framer-motion';
import { MISSION_TYPES } from '../missions/MissionEngine';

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
    amber: { bg: 'rgba(251, 191, 36, 0.15)', border: '#fbbf24', text: '#fbbf24', shadow: 'rgba(251, 191, 36, 0.3)' },
    rose: { bg: 'rgba(251, 113, 133, 0.15)', border: '#fb7185', text: '#fb7185', shadow: 'rgba(251, 113, 133, 0.3)' },
};

/**
 * VisualDots — Renders small stars under a number for visual counting
 * Only shown for Level 1 to help ASD learners connect numbers to quantities
 */
function VisualDots({ count, color = '#22d3ee' }) {
    if (count > 12) return null; // Don't show for large numbers
    const dots = Array.from({ length: count }, (_, i) => i);

    return (
        <div className="flex flex-wrap justify-center gap-0.5 mt-1 max-w-16">
            {dots.map((i) => (
                <motion.div
                    key={i}
                    className="rounded-full"
                    style={{
                        width: 5,
                        height: 5,
                        backgroundColor: color,
                        opacity: 0.7,
                    }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.05, type: 'spring', stiffness: 400 }}
                />
            ))}
        </div>
    );
}

/**
 * AnswerSlot — The pulsing "?" drop target
 */
function AnswerSlot({ answer, answerColor, isAnswered }) {
    const color = COLOR_MAP[answerColor] || COLOR_MAP.cyan;

    if (isAnswered) {
        return (
            <motion.span
                className="text-4xl md:text-6xl font-bold"
                style={{ color: color.text }}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
                {answer}
            </motion.span>
        );
    }

    return (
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
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            id="answer-drop-zone"
        >
            ?
        </motion.div>
    );
}

/**
 * NumberWithDots — A number with optional visual counting dots
 */
function NumberWithDots({ num, showDots, color }) {
    return (
        <motion.div className="flex flex-col items-center" variants={itemVariants}>
            <span className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">{num}</span>
            {showDots && <VisualDots count={num} color={color} />}
        </motion.div>
    );
}

// ══════════════════════════════════════════
//   MAIN COMPONENT
// ══════════════════════════════════════════

export default function EquationDisplay({ question, isAnswered }) {
    const { type } = question;

    // Route to the correct layout based on mission type
    switch (type) {
        case MISSION_TYPES.CRACK_CODE:
            return <SequenceLayout question={question} isAnswered={isAnswered} />;
        case MISSION_TYPES.BALANCE_CARGO:
            return <ComparisonLayout question={question} isAnswered={isAnswered} />;
        case MISSION_TYPES.FUEL_ENGINE:
        default:
            return <EquationLayout question={question} isAnswered={isAnswered} />;
    }
}

/**
 * EquationLayout — Standard math: 3 + 5 = ?
 */
function EquationLayout({ question, isAnswered }) {
    const { num1, num2, operator, answer, answerColor, showDots } = question;
    const color = COLOR_MAP[answerColor] || COLOR_MAP.cyan;

    return (
        <motion.div
            className="glass-panel-strong px-6 py-5 md:px-8 md:py-6 flex items-center justify-center gap-3 md:gap-5 relative overflow-hidden"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            key={`equation-${num1}-${operator}-${num2}`}
        >
            {/* Holographic scan line */}
            <div className="scan-line" />
            {/* Number 1 */}
            <NumberWithDots num={num1} showDots={showDots} color={color.text} />

            {/* Operator */}
            <motion.span
                className="text-3xl md:text-5xl font-bold"
                style={{ color: color.text }}
                variants={itemVariants}
            >
                {operator}
            </motion.span>

            {/* Number 2 */}
            <NumberWithDots num={num2} showDots={showDots} color={color.text} />

            {/* Equals */}
            <motion.span
                className="text-3xl md:text-5xl font-bold text-slate-400"
                variants={itemVariants}
            >
                =
            </motion.span>

            {/* Answer Slot */}
            <motion.div className="relative" variants={itemVariants}>
                <AnswerSlot answer={answer} answerColor={answerColor} isAnswered={isAnswered} />
            </motion.div>
        </motion.div>
    );
}

/**
 * SequenceLayout — Sequence: 2, 4, ?, 8
 */
function SequenceLayout({ question, isAnswered }) {
    const { sequence, missingIndex, answer, answerColor } = question;

    return (
        <motion.div
            className="glass-panel-strong px-6 py-5 md:px-8 md:py-6 flex items-center justify-center gap-2 md:gap-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            key={`sequence-${sequence.join('-')}`}
        >
            {sequence.map((num, i) => (
                <motion.div key={i} className="flex items-center gap-2 md:gap-4" variants={itemVariants}>
                    {i === missingIndex ? (
                        <AnswerSlot answer={answer} answerColor={answerColor} isAnswered={isAnswered} />
                    ) : (
                        <span className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">{num}</span>
                    )}

                    {/* Comma separator (except last) */}
                    {i < sequence.length - 1 && (
                        <span className="text-2xl md:text-4xl text-slate-500 font-bold">,</span>
                    )}
                </motion.div>
            ))}
        </motion.div>
    );
}

/**
 * ComparisonLayout — Comparison: 5 ? 3
 */
function ComparisonLayout({ question, isAnswered }) {
    const { num1, num2, answer, answerColor } = question;

    return (
        <motion.div
            className="glass-panel-strong px-6 py-5 md:px-8 md:py-6 flex items-center justify-center gap-4 md:gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            key={`compare-${num1}-${num2}`}
        >
            {/* Number 1 */}
            <motion.span
                className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg"
                variants={itemVariants}
            >
                {num1}
            </motion.span>

            {/* Comparison Slot */}
            <motion.div className="relative" variants={itemVariants}>
                <AnswerSlot answer={answer} answerColor={answerColor} isAnswered={isAnswered} />
            </motion.div>

            {/* Number 2 */}
            <motion.span
                className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg"
                variants={itemVariants}
            >
                {num2}
            </motion.span>
        </motion.div>
    );
}
