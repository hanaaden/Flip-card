import { useEffect, useState } from "react";

function Flip_card() {
  const initialCards = [
    "❓", "❓", "❓",
    "❓", "❓", "💣",
    "❓", "❓", "⭐",
    "❓", "❓", "❓",
  ];

  const [cards, setCards] = useState<string[]>([]);
  const [appear, setAppear] = useState<boolean[]>([]);
  const [over, setOver] = useState("");
  const [count, setCount] = useState(0);
  const [result, setResult] = useState("when you will win");
  const [gameOver, setGameOver] = useState(false);

  const shuffle = (array: string[]) => {
    return array.sort(() => Math.random() - 0.5);
  };

  const resetHandle = () => {
    setCards(shuffle([...initialCards]));
    setAppear(new Array(initialCards.length).fill(false));
    setCount(0);
    setResult("when you will win");
    setOver("");
    setGameOver(false);
  };

  const winHandle = (index: number, card: string) => {
    const copy = [...appear];
    copy[index] = true;
    setAppear(copy);

    setCount(count + 1);

    if (count >= 2) {
      setOver("game is over");
      setResult("");
      setGameOver(true);
    }

    if (card === "⭐") {
      setResult("you win");
      setOver("game is over");
      setGameOver(true);
    } else if (card === "💣") {
      setResult("haha booooom you lost");
      setOver("game is over");
      setGameOver(true);
    } else if (card === "❓") {
      if (count >= 2) {
        setResult("");
      } else {
        setResult("try again");
      }
    }
  };

  useEffect(() => {
    setCards(shuffle([...initialCards]));
    setAppear(new Array(initialCards.length).fill(false));
  }, []);

  return (
    <div className="min-h-screen  flex flex-col items-center p-6">

      
      <h1 className="text-5xl font-extrabold text-purple-300 mb-4 text-center">
        Flipper Game Mystery
      </h1>

      <p className="text-lg text-purple-200 max-w-3xl text-center mb-6">
        Welcome to Flipper game Mystery! Your goal is to find the ⭐ star while avoiding the 💣 bomb.
        Each card starts hidden behind a mystery ❓ symbol. You only have a few chances — choose wisely!
      </p>

     
      <p className="text-3xl font-bold text-white mb-2">Your count: {count}</p>
      <p className="text-2xl text-purple-200">{result}</p>
      <p className="text-2xl font-bold text-red-500 mb-4">{over}</p>

      
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 p-6 bg-purple-300 rounded-2xl shadow-2xl mb-4">
        {cards.map((card, index) => (
          <button
            key={index}
            onClick={() => winHandle(index, card)}
            disabled={gameOver || appear[index]}
            className="bg-purple-700 text-white text-5xl w-24 h-24 flex items-center justify-center rounded-xl 
                       "
          >
            {appear[index] && card}
          </button>
        ))}
      </div>

      {/* Reset Button */}
      <button
        onClick={resetHandle}
        className="bg-purple-600 hover:bg-purple-800 text-white font-bold px-6 py-2 rounded-xl shadow-md"
      >
        Reset Game
      </button>
    </div>
  );
}

export default Flip_card;
