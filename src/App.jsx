import { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import Starfield from './components/Starfield';
import Spaceship from './components/Spaceship';
import EquationDisplay from './components/EquationDisplay';
import NumberOrb, { orbContainerVariants, orbVariants } from './components/NumberOrb';
import CockpitHUD from './components/CockpitHUD';
import ParticleExplosion from './components/ParticleExplosion';
import LevelComplete from './components/LevelComplete';

/**
 * ══════════════════════════════════════════════════
 * NEBULA NUMBER NAVIGATOR — Main Game Controller
 * ══════════════════════════════════════════════════
 * 
 * State Machine:
 * PLAYING → (correct answer) → CELEBRATING → (auto-advance) → PLAYING
 * PLAYING → (all correct) → LEVEL_COMPLETE → (user clicks) → PLAYING (next level)
 * PLAYING → (wrong answer) → WRONG_FEEDBACK → (auto-reset) → PLAYING
 * 
 * Math Generation:
 * - Level 1-2: Addition, numbers 1-9
 * - Level 3-4: Addition/Subtraction, numbers 1-15
 * - Level 5+: Mixed, numbers 1-20
 */

// ─── Constants ─── //
const QUESTIONS_PER_LEVEL = 5;
const CELEBRATION_DURATION = 1800; // ms
const WRONG_FEEDBACK_DURATION = 800; // ms
const ORB_COLORS = ['cyan', 'magenta', 'lime', 'amber', 'rose'];

// ─── Helpers ─── //
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Generates a math question based on the current level.
 * Returns { num1, num2, operator, answer, answerColor, choices }
 */
function generateQuestion(level) {
  let num1, num2, operator, answer;

  if (level <= 2) {
    // Simple addition
    num1 = randomInt(1, 9);
    num2 = randomInt(1, 9);
    operator = '+';
    answer = num1 + num2;
  } else if (level <= 4) {
    // Addition or subtraction
    operator = Math.random() > 0.5 ? '+' : '-';
    if (operator === '+') {
      num1 = randomInt(1, 12);
      num2 = randomInt(1, 12);
      answer = num1 + num2;
    } else {
      num1 = randomInt(5, 15);
      num2 = randomInt(1, num1 - 1); // Ensure positive result
      answer = num1 - num2;
    }
  } else {
    operator = Math.random() > 0.4 ? '+' : '-';
    if (operator === '+') {
      num1 = randomInt(1, 20);
      num2 = randomInt(1, 20);
      answer = num1 + num2;
    } else {
      num1 = randomInt(5, 20);
      num2 = randomInt(1, num1 - 1);
      answer = num1 - num2;
    }
  }

  // Generate wrong answers that are close to the correct one
  const wrongAnswers = new Set();
  while (wrongAnswers.size < 2) {
    const offset = randomInt(1, 3) * (Math.random() > 0.5 ? 1 : -1);
    const wrong = answer + offset;
    if (wrong > 0 && wrong !== answer && !wrongAnswers.has(wrong)) {
      wrongAnswers.add(wrong);
    }
  }

  // Assign the answer color (correct orb is color-coded to match the slot)
  const answerColor = ORB_COLORS[Math.floor(Math.random() * 3)]; // cyan, magenta, or lime

  // Create choices with the correct answer having the matching color
  const wrongArr = [...wrongAnswers];
  const remainingColors = ORB_COLORS.filter(c => c !== answerColor);
  const shuffledRemainingColors = shuffleArray(remainingColors);

  const choices = shuffleArray([
    { value: answer, color: answerColor, isCorrect: true },
    { value: wrongArr[0], color: shuffledRemainingColors[0], isCorrect: false },
    { value: wrongArr[1], color: shuffledRemainingColors[1], isCorrect: false },
  ]);

  return { num1, num2, operator, answer, answerColor, choices };
}

// ─── Game States ─── //
const GAME_STATES = {
  TITLE: 'TITLE',
  PLAYING: 'PLAYING',
  CELEBRATING: 'CELEBRATING',
  WRONG_FEEDBACK: 'WRONG_FEEDBACK',
  LEVEL_COMPLETE: 'LEVEL_COMPLETE',
};

// ─── Title Screen Component ─── //
function TitleScreen({ onStart }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: 'radial-gradient(ellipse at 50% 30%, rgba(34, 211, 238, 0.08) 0%, transparent 60%), radial-gradient(ellipse at 30% 70%, rgba(232, 121, 249, 0.06) 0%, transparent 60%)',
        }}
      />

      {/* Logo / Title */}
      <motion.div
        className="text-center mb-8"
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.3 }}
      >
        {/* Ship Icon */}
        <motion.div
          className="mx-auto mb-6 w-24 h-24 rounded-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, rgba(34, 211, 238, 0.15), rgba(232, 121, 249, 0.1))',
            border: '2px solid rgba(34, 211, 238, 0.3)',
            boxShadow: '0 0 40px rgba(34, 211, 238, 0.2)',
          }}
          animate={{
            boxShadow: [
              '0 0 40px rgba(34, 211, 238, 0.2)',
              '0 0 60px rgba(34, 211, 238, 0.4)',
              '0 0 40px rgba(34, 211, 238, 0.2)',
            ],
            y: [0, -6, 0],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg width="48" height="48" viewBox="0 0 120 140" fill="none" className="rotate-0">
            <path d="M60 5 L85 50 L90 85 L80 95 L40 95 L30 85 L35 50 Z" fill="url(#tb)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
            <path d="M35 55 L10 90 L15 95 L35 80 Z" fill="#64748b" />
            <path d="M85 55 L110 90 L105 95 L85 80 Z" fill="#64748b" />
            <ellipse cx="60" cy="35" rx="12" ry="15" fill="#22d3ee" opacity="0.7" />
            <defs>
              <linearGradient id="tb" x1="60" y1="0" x2="60" y2="100" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        <h1 className="text-4xl md:text-6xl font-bold mb-3 leading-tight">
          <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-lime-400 bg-clip-text text-transparent">
            Nebula Number
          </span>
          <br />
          <span className="text-white">Navigator</span>
        </h1>
        <p className="text-slate-400 text-base md:text-lg max-w-md mx-auto">
          Fuel your spaceship with math! Solve equations to explore the galaxy.
        </p>
      </motion.div>

      {/* Start Button */}
      <motion.button
        className="px-8 py-4 rounded-2xl font-bold text-lg text-white cursor-pointer
                   flex items-center gap-3"
        style={{
          background: 'linear-gradient(135deg, #22d3ee, #0891b2)',
          boxShadow: '0 0 30px rgba(34, 211, 238, 0.3), 0 4px 15px rgba(0,0,0,0.3)',
        }}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.6 }}
        whileHover={{
          scale: 1.05,
          boxShadow: '0 0 50px rgba(34, 211, 238, 0.5), 0 4px 20px rgba(0,0,0,0.4)',
        }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
        id="start-game-btn"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
        Launch Mission
      </motion.button>

      {/* Instructions */}
      <motion.div
        className="mt-8 glass-panel px-6 py-4 max-w-sm text-center"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.8 }}
      >
        <p className="text-sm text-slate-400">
          <span className="text-cyan-400 font-semibold">How to play:</span> Drag the correct
          number orb to the answer slot to fuel your ship!
        </p>
      </motion.div>
    </motion.div>
  );
}

// ─── Main App ─── //
export default function App() {
  const [gameState, setGameState] = useState(GAME_STATES.TITLE);
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [progress, setProgress] = useState(0);
  const [question, setQuestion] = useState(() => generateQuestion(1));
  const [isAnswered, setIsAnswered] = useState(false);
  const [isBoosting, setIsBoosting] = useState(false);
  const [showParticles, setShowParticles] = useState(false);
  const [wrongOrbIndex, setWrongOrbIndex] = useState(null);

  const gameAreaRef = useRef(null);
  const dropZoneRef = useRef(null);

  // Generate a new question
  const nextQuestion = useCallback(() => {
    setQuestion(generateQuestion(level));
    setIsAnswered(false);
    setIsBoosting(false);
    setWrongOrbIndex(null);
    setGameState(GAME_STATES.PLAYING);
  }, [level]);

  // Start the game from title screen
  const startGame = useCallback(() => {
    setGameState(GAME_STATES.PLAYING);
  }, []);

  // Handle next level
  const handleNextLevel = useCallback(() => {
    setLevel(prev => prev + 1);
    setProgress(0);
    setQuestion(generateQuestion(level + 1));
    setIsAnswered(false);
    setIsBoosting(false);
    setShowParticles(false);
    setWrongOrbIndex(null);
    setGameState(GAME_STATES.PLAYING);
  }, [level]);

  /**
   * Core drag-end handler.
   * Checks if the orb was dropped near the answer zone.
   * Uses bounding rect collision detection.
   */
  const handleDragEnd = useCallback((event, info, value) => {
    if (gameState !== GAME_STATES.PLAYING) return;

    // Get the drop zone element
    const dropZone = document.getElementById('answer-drop-zone');
    if (!dropZone) return;

    const dropRect = dropZone.getBoundingClientRect();
    const { point } = info;

    // Collision detection: check if drag point is within the drop zone
    const isInDropZone =
      point.x >= dropRect.left - 30 &&
      point.x <= dropRect.right + 30 &&
      point.y >= dropRect.top - 30 &&
      point.y <= dropRect.bottom + 30;

    if (!isInDropZone) return;

    if (value === question.answer) {
      // ✅ Correct answer!
      setIsAnswered(true);
      setIsBoosting(true);
      setShowParticles(true);
      setScore(prev => prev + (level * 10));
      setGameState(GAME_STATES.CELEBRATING);

      const newProgress = progress + 1;
      setProgress(newProgress);

      // Check if level is complete
      if (newProgress >= QUESTIONS_PER_LEVEL) {
        setTimeout(() => {
          setShowParticles(false);
          setIsBoosting(false);
          setGameState(GAME_STATES.LEVEL_COMPLETE);
        }, CELEBRATION_DURATION);
      } else {
        // Auto-advance to next question
        setTimeout(() => {
          setShowParticles(false);
          nextQuestion();
        }, CELEBRATION_DURATION);
      }
    } else {
      // ❌ Wrong answer — gentle shake, no harsh feedback
      const orbIndex = question.choices.findIndex(c => c.value === value);
      setWrongOrbIndex(orbIndex);
      setGameState(GAME_STATES.WRONG_FEEDBACK);

      setTimeout(() => {
        setWrongOrbIndex(null);
        setGameState(GAME_STATES.PLAYING);
      }, WRONG_FEEDBACK_DURATION);
    }
  }, [gameState, question, level, progress, nextQuestion]);

  return (
    <div
      ref={gameAreaRef}
      className="relative w-full h-full overflow-hidden select-none"
      style={{
        background: 'linear-gradient(180deg, #0a0e1a 0%, #111827 50%, #0f172a 100%)',
      }}
    >
      {/* ─── Background Layer ─── */}
      <Starfield />

      {/* ─── Title Screen ─── */}
      <AnimatePresence>
        {gameState === GAME_STATES.TITLE && (
          <TitleScreen onStart={startGame} />
        )}
      </AnimatePresence>

      {/* ─── Game Content ─── */}
      <AnimatePresence>
        {gameState !== GAME_STATES.TITLE && (
          <motion.div
            className="relative z-10 w-full h-full flex flex-col items-center justify-center gap-6 md:gap-8 px-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* ─── HUD ─── */}
            <CockpitHUD
              score={score}
              level={level}
              progress={progress}
              totalQuestions={QUESTIONS_PER_LEVEL}
            />

            {/* ─── Spaceship ─── */}
            <motion.div
              className="mb-2"
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                type: 'spring',
                stiffness: 150,
                damping: 20,
                delay: 0.1,
              }}
            >
              <Spaceship isBoosting={isBoosting} />
            </motion.div>

            {/* ─── Equation ─── */}
            <EquationDisplay
              num1={question.num1}
              num2={question.num2}
              operator={question.operator}
              answer={question.answer}
              answerColor={question.answerColor}
              isAnswered={isAnswered}
            />

            {/* ─── Number Orbs ─── */}
            <AnimatePresence mode="wait">
              {!isAnswered && (
                <motion.div
                  key={`orbs-${question.num1}-${question.num2}-${question.operator}`}
                  className="flex items-center justify-center gap-5 md:gap-8 mt-4"
                  variants={orbContainerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  {question.choices.map((choice, index) => (
                    <NumberOrb
                      key={`${choice.value}-${index}`}
                      number={choice.value}
                      color={choice.color}
                      isCorrect={choice.isCorrect}
                      isWrong={wrongOrbIndex === index}
                      onDragEnd={handleDragEnd}
                      dragConstraints={gameAreaRef}
                      index={index}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* ─── "Correct!" flash text ─── */}
            <AnimatePresence>
              {gameState === GAME_STATES.CELEBRATING && (
                <motion.div
                  className="absolute top-1/3 left-1/2 -translate-x-1/2 text-center"
                  initial={{ scale: 0, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.5, opacity: 0, y: -20 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                >
                  <p
                    className="text-5xl md:text-7xl font-bold drop-shadow-2xl"
                    style={{
                      background: 'linear-gradient(135deg, #22d3ee, #a3e635)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      filter: 'drop-shadow(0 0 20px rgba(34, 211, 238, 0.5))',
                    }}
                  >
                    Correct!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Particle Explosion ─── */}
      <ParticleExplosion
        isActive={showParticles}
        onComplete={() => setShowParticles(false)}
      />

      {/* ─── Level Complete Overlay ─── */}
      <LevelComplete
        isVisible={gameState === GAME_STATES.LEVEL_COMPLETE}
        score={score}
        level={level}
        onNextLevel={handleNextLevel}
      />
    </div>
  );
}
