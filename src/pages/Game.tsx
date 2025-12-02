import { useState, useEffect, useRef } from "react";

// Jogo da cobrinha simples em React com tema dark estilo Vercel/Next
export default function SnakeGame() {
  const canvasRef = useRef(null);

  const gridSize = 20;
  const tileCount = 20;

  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [velocity, setVelocity] = useState({ x: 0, y: 0 });
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setVelocity({ x: 0, y: 0 });
    setFood({ x: 5, y: 5 });
    setScore(0);
    setGameOver(false);
  };

  const moveSnake = () => {
    const newSnake = [...snake];
    const head = { ...newSnake[0] };

    head.x += velocity.x;
    head.y += velocity.y;

    // Bateu na borda
    if (
      head.x < 0 ||
      head.x >= tileCount ||
      head.y < 0 ||
      head.y >= tileCount
    ) {
      setGameOver(true);
      return;
    }

    // Comeu a comida
    if (head.x === food.x && head.y === food.y) {
      newSnake.push({});
      setScore((s) => s + 1);
      setFood({
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount),
      });
    }

    // Move corpo
    for (let i = newSnake.length - 1; i > 0; i--) {
      newSnake[i] = { ...newSnake[i - 1] };
    }

    newSnake[0] = head;

    // Bateu no próprio corpo
    for (let i = 1; i < newSnake.length; i++) {
      if (newSnake[i].x === head.x && newSnake[i].y === head.y) {
        setGameOver(true);
        return;
      }
    }

    setSnake(newSnake);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (!gameOver) moveSnake();
    }, 120);

    return () => clearInterval(interval);
  }, [snake, velocity, gameOver]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case "ArrowUp":
          if (velocity.y === 1) break;
          setVelocity({ x: 0, y: -1 });
          break;
        case "ArrowDown":
          if (velocity.y === -1) break;
          setVelocity({ x: 0, y: 1 });
          break;
        case "ArrowLeft":
          if (velocity.x === 1) break;
          setVelocity({ x: -1, y: 0 });
          break;
        case "ArrowRight":
          if (velocity.x === -1) break;
          setVelocity({ x: 1, y: 0 });
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [velocity]);

  // Render do Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#0D1117";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Comida
    ctx.fillStyle = "#2ea043";
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);

    // Cobra
    ctx.fillStyle = "#58a6ff";
    snake.forEach((segment) => {
      ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
    });
  }, [snake, food]);

  return (
    <div className="min-h-screen bg-[#0D1117] flex flex-col items-center justify-center text-white p-4">
      <div className="bg-[#161B22] border border-[#30363D] p-6 rounded-2xl shadow-xl text-center w-full max-w-md mb-4">
        <h1 className="text-3xl font-bold mb-2">Jogo da Cobrinha</h1>
        <p className="text-gray-300 mb-2">Use as setas para mover a cobra.</p>
        <p className="text-lg">Score: <span className="text-[#2ea043] font-bold">{score}</span></p>
      </div>

      <canvas
        ref={canvasRef}
        width={gridSize * tileCount}
        height={gridSize * tileCount}
        className="border border-[#30363D] rounded-xl bg-[#0D1117]"
      />

      {gameOver && (
        <div className="mt-6 text-center">
          <p className="text-xl mb-4">💀 Fim de jogo! Score: {score}</p>
          <button
            onClick={resetGame}
            className="bg-[#238636] px-4 py-2 rounded-xl hover:opacity-90 transition"
          >
            Jogar novamente
          </button>
        </div>
      )}
    </div>
  );
}