import React, { useState } from "react";
import { motion } from "framer-motion";
import "./Hero.css";

const messages = [
  "I love you 💖",
  "You are bound to love me 😌",
  "You have no other option 😏",
  "Only me. Forever. 💘",
  "Your heart already chose me 💓",
  "Running away is not allowed 🚫",
  "Accept your destiny 😌",
  "You clicked Yes in your heart already 💞",
  "We are a forever thing now 💍",
  "Game over… you are mine 😜"
];



const Hero = () => {
  const [step, setStep] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  // YES button runs FAR away now
  const moveButton = () => {
    const x = (Math.random() - 0.5) * 600; // bigger horizontal range
    const y = (Math.random() - 0.5) * 400; // bigger vertical range

    setPos({ x, y });

    if (step <= messages.length) {
      setStep((prev) => prev + 1);
    }
  };

  return (
    <div className="hero">
      <div className="card">
        {step <= messages.length ? (
          <>
            <h1>Suraj, will you be My Valentine? 💌</h1>

            <div className="msgWrap">
              {messages.slice(0, step).map((m, i) => (
                <motion.p
                  key={i}
                  className="msg"
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.4,
                    ease: "easeOut",
                    delay: i * 0.05,
                  }}
                >
                  {m}
                </motion.p>
              ))}
            </div>

            <div className="btns">
              <button
                className="No"
                onMouseEnter={moveButton}
                onClick={moveButton}
                style={{
                  transform: `translate(${pos.x}px, ${pos.y}px)`,
                }}
              >
                No
              </button>

              <button
                className="Yes"
                onClick={() => setStep(messages.length + 1)}
              >
                Yes
              </button>
            </div>
          </>
        ) : (
          <div className="success">
            <h1>You made the best choice ✨</h1>

            <motion.p
              className="msg"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              Because you don't even have a choice...
            </motion.p>

            <img
              src="https://media.giphy.com/media/3oz8xAFtqoOUUrsh7W/giphy.gif"
              alt="clapping"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Hero;
