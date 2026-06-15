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

  const flipCard = () => {
    setFlipped(!flipped);
  };

  const nextCard = () => {
    let randomIndex = Math.floor(Math.random() * cards.length);

    while (randomIndex === currentCard) {
      randomIndex = Math.floor(Math.random() * cards.length);
    }

    setCurrentCard(randomIndex);
    setFlipped(false);
  };

  return (
    <div className="app">
      <h1>Computer Science Flashcards</h1>
      <h3>Come test your knowledge of CS terms !!</h3>
      <p>Total cards: {cards.length}</p>

      <div className="card" onClick={flipCard}>
        <h2>{flipped ? cards[currentCard].answer : cards[currentCard].question}</h2>
      </div>

      <button onClick={nextCard}>Next Card</button>
    </div>
  );
}

export default App;