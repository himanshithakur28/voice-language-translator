import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [text, setText] = useState("");

  const [translated, setTranslated] = useState(
    "Translation will appear here"
  );

  const [history, setHistory] = useState([]);


  // Speech Recognition Language
  const [sourceLanguage, setSourceLanguage] = useState("en-US");


  // Translation Language
  const [targetLanguage, setTargetLanguage] = useState("hi");


  const speechLanguages = {
    hi: "hi-IN",
    en: "en-US",
    fr: "fr-FR",
    es: "es-ES"
  };


  // Translation Function
  async function translateText() {

    if (!text.trim()) {

      alert("Please enter or speak some text first.");

      return;

    }


    try {

      const response = await axios.get(
        "https://api.mymemory.translated.net/get",
        {
          params: {
            q: text,
            langpair:
              `${sourceLanguage.split("-")[0]}|${targetLanguage}`
          }
        }
      );


      const result =
        response.data.responseData.translatedText;


      setTranslated(result);


      setHistory([
        {
          original: text,
          translation: result
        },
        ...history
      ]);


    } catch (error) {

      console.log(
        "Translation error:",
        error
      );

      alert(
        "Translation failed. Please try again."
      );

    }

  }




  // Speech To Text
  function startListening() {

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;


    if (!SpeechRecognition) {

      alert(
        "Speech recognition is not supported. Use Google Chrome."
      );

      return;

    }


    const recognition =
      new SpeechRecognition();


    recognition.lang =
      sourceLanguage;


    recognition.continuous = false;

    recognition.interimResults = false;


    recognition.start();



    recognition.onresult = (event) => {

      const speechText =
        event.results[0][0].transcript;


      setText(speechText);

    };


    recognition.onerror = (error) => {

      console.log(
        "Speech error:",
        error
      );

    };

  }




  // Text To Speech
  function speakTranslation() {


    if (
      translated === "Translation will appear here"
    ) {

      alert(
        "Please translate something first."
      );

      return;

    }


    const speech =
      new SpeechSynthesisUtterance(
        translated
      );


    speech.lang =
      speechLanguages[targetLanguage];


    speech.rate = 1;

    speech.pitch = 1;


    window.speechSynthesis.cancel();

    window.speechSynthesis.speak(
      speech
    );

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
          onChange={(e)=>
            setSourceLanguage(e.target.value)
          }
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

          onChange={(e)=>
            setText(e.target.value)
          }

        />



        <button onClick={startListening}>
          🎤 Speak
        </button>





        <label>
          Target Language
        </label>



        <select

          value={targetLanguage}

          onChange={(e)=>
            setTargetLanguage(e.target.value)
          }

        >

          <option value="hi">
            Hindi
          </option>


          <option value="en">
            English
          </option>


          <option value="fr">
            French
          </option>


          <option value="es">
            Spanish
          </option>


        </select>




        <button onClick={translateText}>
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





        <h2>
          History
        </h2>


        <div className="history">


          {
            history.map((item,index)=>(

              <div key={index}>

                <p>
                  <b>
                    Input:
                  </b>{" "}
                  {item.original}
                </p>


                <p>
                  <b>
                    Output:
                  </b>{" "}
                  {item.translation}
                </p>


                <hr />

              </div>

            ))
          }


        </div>



      </div>


    </div>

  );

}


export default App;