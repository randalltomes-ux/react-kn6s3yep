import React, { useState, useEffect } from "react";


const generalPrompts = [
  "What’s something small I did recently that meant a lot to you?",
  "What’s one thing we’re doing better now than five years ago?",
  "What do you need more of from me this week?",
  "What’s a memory of us that still makes you smile?",
  "How can we support each other with our kids right now?"
];

const intimacyPrompts = [
  "What helps you feel emotionally safe with me?",
  "What kind of affection feels best right now?",
  "Is there something you’ve been wanting but haven’t said?",
  "What helps you transition into closeness at night?",
  "How can we take care of each other after intimacy?"
];

const afterCarePrompts = [
  "What felt especially good or meaningful?",
  "Is there anything you need right now — space, closeness, reassurance?",
  "How can we carry this feeling into tomorrow?"
];

export default function App() {
  const [mode, setMode] = useState("general");
  const [prompt, setPrompt] = useState("");
  const [isEvening, setIsEvening] = useState(false);

  useEffect(() => {
    const hour = new Date().getHours();
    setIsEvening(hour >= 18);
  }, []);

  const getPrompt = () => {
    let source = generalPrompts;

    if (mode === "intimacy" && isEvening) {
      source = [...intimacyPrompts, ...afterCarePrompts];
    }

    const random = source[Math.floor(Math.random() * source.length)];
    setPrompt(random);
  };

  return (
    <div style={{ padding: 24, maxWidth: 600, margin: "auto" }}>
      <h1>Daily Connection</h1>

      <div style={{ marginBottom: 16 }}>
        <button onClick={() => setMode("general")}>General</button>
        <button
          onClick={() => setMode("intimacy")}
          disabled={!isEvening}
          style={{ marginLeft: 8 }}
        >
          Intimacy (Evening)
        </button>
      </div>

      <button onClick={getPrompt}>Get Today’s Prompt</button>

      {prompt && (
        <div style={{ marginTop: 24, fontSize: 18 }}>
          {prompt}
        </div>
      )}

      {!isEvening && mode === "intimacy" && (
        <p style={{ marginTop: 12, color: "#888" }}>
          Intimacy mode unlocks in the evening.
        </p>
      )}
    </div>
  );
}

