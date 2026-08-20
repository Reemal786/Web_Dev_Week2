# 💻 CodeCards — Computer Science Flashcards

**CodeCards** is an interactive flashcard application designed to help users review and test their knowledge of fundamental **computer science concepts**.

Rather than simply flipping through flashcards, users can enter an answer before revealing the solution and receive immediate feedback on whether their response is correct.

## 🎯 Purpose

CodeCards was built to create a more interactive way to review computer science concepts while practicing **state management, event handling, conditional rendering, and user input validation in React**.

Instead of passively reading flashcards, users are encouraged to recall an answer first and receive immediate feedback on their response.

## ✨ Features

* **Computer Science Flashcards** — Review questions covering computer science concepts
* **Interactive Answering** — Enter an answer before revealing the back of a card
* **Instant Feedback** — Receive visual feedback indicating whether an answer is correct or incorrect
* **Card Flipping** — Reveal the answer after attempting a question
* **Forward Navigation** — Move through the flashcard deck in sequence
* **Backward Navigation** — Return to previously viewed cards
* **Navigation Boundaries** — Prevents users from navigating past the beginning or end of the deck
* **Progressive Review** — Work through questions in a consistent, ordered sequence

## 🛠️ Tech Stack

**Frontend**

* React
* JavaScript
* HTML
* CSS
* Vite

## 🧠 How It Works

Each flashcard contains a computer science question and its corresponding answer.

Users work through the deck by:

1. Reading the question displayed on the card
2. Entering their answer into the input field
3. Submitting their guess
4. Receiving immediate correct or incorrect feedback
5. Flipping the card to reveal the expected answer
6. Navigating forward or backward through the deck

```text
        Flashcard Question
               │
               ▼
         Enter Answer
               │
               ▼
         Submit Guess
               │
          ┌────┴────┐
          ▼         ▼
       Correct   Incorrect
          │         │
          └────┬────┘
               ▼
         Reveal Answer
               │
               ▼
      Previous / Next Card
```

## 🔮 Future Improvements

* Shuffle the flashcard deck
* Track current and longest correct-answer streaks
* Allow partial or case-insensitive answer matching
* Allow users to mark concepts as mastered
* Remove mastered cards from the active study deck
* Organize questions by computer science topic
* Add difficulty levels
* Track study progress across sessions

## 👩‍💻 Author

**Reemal Hoor**
Computer Engineering
