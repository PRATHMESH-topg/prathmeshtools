import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import textToSpeechImg from "./texts.jpeg";
import textSummarizationImg from "./summary-banner.jpg";
import TextToSpeech from "./texttospeech";
import TextSummarization from "./textsum";

const App = () => {
  return (
    <Router>
      <div style={styles.container}>
        <FeatureBox
          title="Text to Speech"
          buttonLabel="TextToSpeech"
          link="/text-to-speech"
          image={textSummarizationImg}
        />
        <FeatureBox
          title="Text Summarization"
          buttonLabel="EnterText"
          link="/text-summarization"
          image={textToSpeechImg}
        />
      </div>
      <Routes>
        <Route path="/text-to-speech" element={<TextToSpeech />} />
        <Route path="/text-summarization" element={<TextSummarization />} />
      </Routes>
    </Router>
  );
};

const FeatureBox = ({ title, buttonLabel, link, image }) => {
  return (
    <div style={styles.box}>
      <div style={styles.imageBox}>
        <img src={image} alt={title} style={styles.image} />
      </div>
      <h2>{title}</h2>
      <Link to={link} style={styles.button} className="button">{buttonLabel}</Link>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "space-around",
    padding: "20px",
  },
  box: {
    width: "500px",
    padding: "20px",
    background: "#f0f0f0",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
  },
  imageBox: {
    width: "100%",
    height: "150px",
    marginBottom: "10px",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "5px",
  },
  button: {
    display: "inline-block",
    padding: "10px 20px",
    marginTop: "10px",
    background: "#007bff",
    color: "white",
    textDecoration: "none",
    borderRadius: "5px",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  buttonHover: {
    transform: "scale(1.1)",
    boxShadow: "0 0 10px rgba(0, 123, 255, 0.7)",
  }
};

export default App;

// Adding global styles for hover effect
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(
  `.button:hover { transform: scale(1.1); box-shadow: 0 0 10px rgba(0, 123, 255, 0.7); }`,
  styleSheet.cssRules.length
);


