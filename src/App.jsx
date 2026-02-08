import { useState, useEffect } from 'react';

function App() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState('focus'); // 'focus' or 'break'

  // 타이머 로직 (Time Logic)
  useEffect(() => {
    let interval = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      // Optional: Sound here! 🔔
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const handleModeSwitch = (newMode) => {
    setMode(newMode);
    setIsRunning(false);
    setTimeLeft(newMode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    // 전체 배경: 크림색과 소프트 핑크 그라데이션
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-cream via-soft-pink to-pink-200 font-sans text-gray-800 selection:bg-hot-pink selection:text-white">

      {/* 메인 카드: 하얀색에 둥근 모서리, 핑크 그림자 */}
      <div className="relative p-10 bg-white/90 backdrop-blur-sm rounded-[3rem] shadow-2xl border-4 border-white ring-4 ring-pink-100 max-w-md w-full mx-4 transform transition-all hover:scale-[1.02] duration-500">

        {/* 장식용 이모지 */}
        <div className="absolute -top-6 -left-6 text-6xl animate-bounce-slow">🎀</div>
        <div className="absolute -bottom-6 -right-6 text-6xl animate-pulse">💖</div>

        {/* 제목 */}
        <h1 className="text-5xl font-extrabold text-center mb-10 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-hot-pink to-deep-pink drop-shadow-sm">
          {mode === 'focus' ? 'Focus Time! 🔥' : 'Break Time! 🍰'}
        </h1>

        {/* 모드 전환 버튼들 (Focus / Break) */}
        <div className="flex justify-center mb-10 space-x-4 bg-gray-100 p-2 rounded-full shadow-inner">
          <button
            onClick={() => handleModeSwitch('focus')}
            className={`px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 transform ${mode === 'focus'
                ? 'bg-hot-pink text-white shadow-lg scale-105'
                : 'text-gray-400 hover:text-hot-pink hover:bg-white'
              }`}
          >
            Work 💻
          </button>
          <button
            onClick={() => handleModeSwitch('break')}
            className={`px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 transform ${mode === 'break'
                ? 'bg-mint-accent text-gray-800 shadow-lg scale-105'
                : 'text-gray-400 hover:text-mint-accent hover:bg-white'
              }`}
          >
            Rest 🏖️
          </button>
        </div>

        {/* 타이머 숫자 */}
        <div className="text-8xl font-black text-center mb-12 font-mono tracking-tighter text-deep-pink drop-shadow-md">
          {formatTime(timeLeft)}
        </div>

        {/* 컨트롤 버튼 (Start/Pause, Reset) */}
        <div className="flex justify-center items-center space-x-6">
          <button
            onClick={handleStartPause}
            className={`w-36 py-4 rounded-3xl font-extrabold text-2xl text-white shadow-xl transition-all duration-200 transform active:scale-90 active:rotate-1 ${isRunning
                ? 'bg-gradient-to-r from-orange-400 to-red-400 hover:from-orange-500 hover:to-red-500 ring-4 ring-orange-200'
                : 'bg-gradient-to-r from-hot-pink to-purple-400 hover:from-deep-pink hover:to-purple-500 ring-4 ring-pink-200'
              }`}
          >
            {isRunning ? 'Pause ⏸️' : 'Start ▶️'}
          </button>

          <button
            onClick={handleReset}
            className="p-4 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-hot-pink transition-all duration-200 shadow-md transform active:scale-90 border-2 border-transparent hover:border-hot-pink"
            title="Reset Timer"
          >
            <span className="text-2xl">🔄</span>
          </button>
        </div>
      </div>

      {/* 푸터 */}
      <div className="mt-10 text-center font-bold text-deep-pink/60 text-sm animate-pulse">
        Made with ❤️ by Kodari & Boss 🐟✨
      </div>
    </div>
  );
}

export default App;
