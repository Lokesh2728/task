import React, { useState } from "react";
import { motion } from "framer-motion";
import "./App.css";

const messages = [
  "I will never Ignore You ❤️",
  "Every moment with you feels magical ✨",
  "I will always respect You ❤️",
  "Your smile makes everything brighter ☀️",
  "I will always take care of You ❤️",
  "I will always there for you in every situation ☀️",
  "And I just wanted you to know that 💖"
];

function App() {

  const [showHeart, setShowHeart] = useState(true);
  const [access, setAccess] = useState(false);
  const [answer, setAnswer] = useState("");

  const correctAnswer = "earings";

  const checkAnswer = () => {
    if (answer.toLowerCase() === correctAnswer) {
      setAccess(true);
    } else {
      alert("Oops! Wrong answer ❤️ Try again.");
    }
  };

  const restartExperience = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  /* HEART SCREEN */

  if (showHeart) {
    return (
      <div className="heartScreen">

        <div
          className="heart"
          onClick={() => setShowHeart(false)}
        >
          ❤️
        </div>

        <p className="heartHint">
          Click on heart to explore
        </p>

      </div>
    );
  }

  /* QUESTION SCREEN */

  if (!access) {
    return (
      <div className="gate">

        <h2>Answer this to continue ❤️</h2>
        <p>Which item I gifted you on our first ride?</p>

        <input
          type="text"
          placeholder="Your answer..."
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />

        <button onClick={checkAnswer}>Enter</button>

        <p className="bounceHint">
          Answer correctly to unlock the surprise ❤️
        </p>

      </div>
    );
  }

  /* MAIN PAGE */

  return (
    <div className="container">

      <p className="hint">Scroll to explore ❤️</p>

      {messages.map((msg, index) => (
          <motion.div
            key={index}
            className="card"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            {msg}
          </motion.div>
      ))}

      <div className="final">
        <h2>If you ever need to talk, you know whom to contact 💌</h2>
        <p>Sometimes the smallest gestures take the biggest place in our hearts.</p>

        <button onClick={restartExperience}>
          Okay ❤️
        </button>
      </div>

    </div>
  );
}

export default App;