import { useState } from "react";
import "./App.css";

function App() {

  const [text, setText] = useState("");
  const [translated, setTranslated] = useState(
    "Translation will appear here"
  );

  const [sourceLanguage, setSourceLanguage] = useState("en-US");
  const [targetLanguage, setTargetLanguage] = useState("hi");


  // Speech To Text
  function startListening() {

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;


    if (!SpeechRecognition) {

      alert(
        "Speech recognition is not supported. Please use Google Chrome."
      );

      return;

    }


    const recognition = new SpeechRecognition();


    recognition.lang = sourceLanguage;

    recognition.continuous = false;

    recognition.interimResults = false;


    recognition.start();


    recognition.onresult = (event) => {

      const speechText =
        event.results[0][0].transcript;


      setText(speechText);

    };


    recognition.onerror = (error) => {

      console.log("Speech error:", error);

    };

  }



  // Text To Speech
  function speakTranslation() {

    const speech =
      new SpeechSynthesisUtterance(translated);


    speech.lang = targetLanguage;


    window.speechSynthesis.speak(speech);

  }



  return (

    <div className="container">


      <h1>
        🎤 Voice Language Translator
      </h1>



      <div className="card">


        <label>
          Source Language
        </label>


        <select
          value={sourceLanguage}
          onChange={(e)=>setSourceLanguage(e.target.value)}
        >

          <option value="en-US">
            English
          </option>


          <option value="hi-IN">
            Hindi
          </option>


          <option value="fr-FR">
            French
          </option>


          <option value="es-ES">
            Spanish
          </option>


        </select>



        <textarea

          placeholder="Enter text or use microphone..."

          value={text}

          onChange={(e)=>setText(e.target.value)}

        />



        <button onClick={startListening}>

          🎤 Speak

        </button>




        <label>
          Target Language
        </label>


        <select
          value={targetLanguage}
          onChange={(e)=>setTargetLanguage(e.target.value)}
        >

          <option value="hi-IN">
            Hindi
          </option>


          <option value="en-US">
            English
          </option>


          <option value="fr-FR">
            French
          </option>


          <option value="es-ES">
            Spanish
          </option>


        </select>




        <button>

          Translate

        </button>




        <h2>
          Translation:
        </h2>



        <div className="result">

          {translated}

        </div>




        <button onClick={speakTranslation}>

          🔊 Listen

        </button>



      </div>


    </div>

  );

}


export default App;