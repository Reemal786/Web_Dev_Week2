import { useState } from "react";
import "./App.css";

function App() {
  const cards = [
    { question: "What does CPU stand for?", answer: "Central Processing Unit" },
    { question: "What does RAM stand for?", answer: "Random Access Memory" },
    { question: "What does HTML stand for?", answer: "HyperText Markup Language" },
    { question: "What does CSS stand for?", answer: "Cascading Style Sheets" },
    { question: "What does API stand for?", answer: "Application Programming Interface" },
    { question: "What does URL stand for?", answer: "Uniform Resource Locator" },
    { question: "What does IP stand for?", answer: "Internet Protocol" },
    { question: "What does USB stand for?", answer: "Universal Serial Bus" },
    { question: "What does AI stand for?", answer: "Artificial Intelligence" },
    { question: "What does ML stand for?", answer: "Machine Learning" }
  ];

  const [currentCard, setCurrentCard] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState("");

  const flipCard = () => {
    setFlipped(!flipped);
  };

  const checkAnswer = () => {
    if (guess.trim().toLowerCase() === cards[currentCard].answer.toLowerCase()) {
      setFeedback("Correct!");
    } else {
      setFeedback("Incorrect. Try again!");
    }
  };

  const nextCard = () => {
    if (currentCard < cards.length - 1) {
      setCurrentCard(currentCard + 1);
      setFlipped(false);
      setGuess("");
      setFeedback("");
    }
  };

  const previousCard = () => {
    if (currentCard > 0) {
      setCurrentCard(currentCard - 1);
      setFlipped(false);
      setGuess("");
      setFeedback("");
    }
  };

  return (
    <div className="app">
      <h1>Computer Science Flashcards</h1>
      <h3>Test your knowledge of common computer science terms.</h3>
      <p>Total cards: {cards.length}</p>
      <p>Card {currentCard + 1} of {cards.length}</p>

      <div className="card" onClick={flipCard}>
        <h2>{flipped ? cards[currentCard].answer : cards[currentCard].question}</h2>
      </div>

      <div className="guess-section">
        <label htmlFor="guess">Enter your guess:</label>
        <input
          id="guess"
          type="text"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          placeholder="Type your answer here"
        />
        <button onClick={checkAnswer}>Submit Guess</button>
      </div>

      <p className={feedback === "Correct!" ? "correct" : "incorrect"}>
        {feedback}
      </p>

      <div className="buttons">
        <button onClick={previousCard} disabled={currentCard === 0}>
          Back
        </button>

        <button onClick={nextCard} disabled={currentCard === cards.length - 1}>
          Next
        </button>
      </div>
    </div>
  );
}

export default App;