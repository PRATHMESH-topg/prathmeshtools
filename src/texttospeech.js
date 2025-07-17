import React, { useState } from "react";

const TextToSpeech = () => {
  const [text, setText] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);

  const handleTextToSpeech = async () => {
    if (!text.trim()) return;

    setIsPlaying(true);

    const url = `https://streamlined-edge-tts.p.rapidapi.com/tts?text=${encodeURIComponent(
      text
    )}&voice=en-US-Jenny`;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-rapidapi-host": "streamlined-edge-tts.p.rapidapi.com",
          "x-rapidapi-key": "f53bce8d8cmsh7a715dfe97fb9c3p18d4bcjsn92c562173f30",
        },
        body: JSON.stringify({ voice: "en-US-Jenny", text }),
      });
      
      const blob = await response.blob();
      const audioUrl = URL.createObjectURL(blob);
      const audio = new Audio(audioUrl);
      audio.play();
      
      audio.onended = () => setIsPlaying(false);
    } catch (error) {
      console.error("Error converting text to speech:", error);
      setIsPlaying(false);
    }
  };

  return (
    <div style={styles.container}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text to convert into speech..."
        style={styles.textInput}
      />
      <button onClick={handleTextToSpeech} style={styles.button}>
        🎤
      </button>
      {isPlaying && <div style={styles.musicAnimation}>🎵🎶🎵</div>}
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    textAlign: "center",
  },
  textInput: {
    width: "300px",
    height: "100px",
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
  button: {
    marginTop: "10px",
    padding: "10px 15px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "50%",
    fontSize: "20px",
    cursor: "pointer",
    transition: "transform 0.2s",
  },
  buttonHover: {
    transform: "scale(1.1)",
  },
  musicAnimation: {
    marginTop: "10px",
    fontSize: "24px",
    animation: "pulse 1s infinite alternate",
  },
};

export default TextToSpeech;

