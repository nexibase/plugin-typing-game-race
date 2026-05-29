// src/plugins/typing-game-race/routes/page.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RotateCcw, Trophy, Zap } from 'lucide-react';

const SENTENCES = [
  'The quick brown fox jumps over the lazy dog.',
  'Practice makes perfect, but nobody is perfect, so why practice?',
  'A journey of a thousand miles begins with a single step.',
  'To be or not to be, that is the question.',
  'All that glitters is not gold, but it sure looks pretty.',
  'Time flies like an arrow; fruit flies like a banana.',
  'The early bird catches the worm, but the second mouse gets the cheese.',
  'Knowledge is power, but enthusiasm pulls the switch.',
  'Life is what happens when you are busy making other plans.',
  'The only way to do great work is to love what you do.',
  'Success is not final, failure is not fatal: it is the courage to continue that counts.',
  'In the middle of difficulty lies opportunity.',
];

export default function TypingRacePage() {
  const [sentence, setSentence] = useState('');
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSentence(SENTENCES[Math.floor(Math.random() * SENTENCES.length)]);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (!startTime && value.length === 1) {
      setStartTime(Date.now());
    }

    setUserInput(value);

    if (value === sentence) {
      setEndTime(Date.now());
      setIsComplete(true);
    }
  };

  const resetRace = () => {
    setSentence(SENTENCES[Math.floor(Math.random() * SENTENCES.length)]);
    setUserInput('');
    setStartTime(null);
    setEndTime(null);
    setIsComplete(false);
    inputRef.current?.focus();
  };

  const calculateWPM = () => {
    if (!startTime || !endTime) return 0;
    const minutes = (endTime - startTime) / 60000;
    const words = sentence.split(' ').length;
    return Math.round(words / minutes);
  };

  const calculateAccuracy = () => {
    if (userInput.length === 0) return 100;
    let correct = 0;
    for (let i = 0; i < userInput.length; i++) {
      if (userInput[i] === sentence[i]) correct++;
    }
    return Math.round((correct / userInput.length) * 100);
  };

  const getCharacterClass = (index: number) => {
    if (index >= userInput.length) return 'text-gray-400';
    return userInput[index] === sentence[index]
      ? 'text-green-600 bg-green-50'
      : 'text-red-600 bg-red-50';
  };

  const progress = sentence.length > 0 ? (userInput.length / sentence.length) * 100 : 0;

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2 flex items-center justify-center gap-2">
          <Zap className="w-8 h-8 text-yellow-500" />
          Typing Race
        </h1>
        <p className="text-gray-600">Type the sentence as fast and accurately as possible!</p>
      </div>

      <Card className="p-8">
        <div className="mb-6 p-4 bg-gray-50 rounded-lg font-mono text-xl leading-relaxed">
          {sentence.split('').map((char, index) => (
            <span key={index} className={getCharacterClass(index)}>
              {char}
            </span>
          ))}
        </div>

        <div className="mb-6 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500 transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={userInput}
          onChange={handleInputChange}
          disabled={isComplete}
          placeholder="Start typing here..."
          className="w-full p-4 border-2 border-gray-300 rounded-lg text-lg font-mono focus:border-blue-500 focus:outline-none disabled:bg-gray-100"
          autoFocus
        />

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-3xl font-bold text-blue-600">{calculateWPM()}</div>
            <div className="text-sm text-gray-600">WPM</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-3xl font-bold text-green-600">{calculateAccuracy()}%</div>
            <div className="text-sm text-gray-600">Accuracy</div>
          </div>
        </div>

        {isComplete && (
          <div className="mt-6 p-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg text-center">
            <Trophy className="w-12 h-12 text-yellow-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Race Complete! 🎉</h3>
            <p className="text-gray-600 mb-4">
              You typed at <strong>{calculateWPM()} WPM</strong> with{' '}
              <strong>{calculateAccuracy()}% accuracy</strong>!
            </p>
          </div>
        )}

        <Button onClick={resetRace} className="w-full mt-6" size="lg">
          <RotateCcw className="w-4 h-4 mr-2" />
          Race Again
        </Button>
      </Card>

      <div className="mt-8 text-center text-sm text-gray-500">
        <p>
          💡 Tip: Focus on accuracy first, then speed. Press Enter or click &quot;Race Again&quot;
          to try a new sentence.
        </p>
      </div>
    </div>
  );
}
