#  Voice-Enabled Language Translation Assistant

A responsive web application that allows users to translate languages using text input or voice commands. The application integrates Speech-to-Text (STT), Translation API, and Text-to-Speech (TTS) capabilities to provide a complete voice-based translation experience.

##  Features

###  Speech-to-Text (STT)
- Convert spoken words into text using the browser's built-in Speech Recognition API.
- Supports multiple languages.
- Users can speak instead of typing.

###  Language Translation
- Translate text between different languages using MyMemory Translation API.
- Supports languages like:
  - English
  - Hindi
  - French
  - Spanish

###  Text-to-Speech (TTS)
- Listen to translated text using browser speech synthesis.
- Provides audio output in the selected target language.

###  Translation History
- Stores previous translations during the session.
- Displays original text and translated results.

# 📸 Screenshots

## Main Interface

![Main UI](screenshots/main-ui.png)


## Translation Result

![Translation Result](screenshots/result.png)
---

###  Responsive Design
- Works on desktop and mobile screens.
- Clean and user-friendly interface.

---

#  Tech Stack

## Frontend
- React.js
- Vite
- JavaScript (ES6+)
- CSS3

## APIs & Browser Technologies
- Web Speech API (Speech Recognition)
- Speech Synthesis API
- MyMemory Translation API

## Tools
- npm
- Git
- GitHub

---

#  Project Structure

```
voice-language-translator/
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│
├── public/
│
├── package.json
├── vite.config.js
└── README.md
```

---

#  Installation & Setup

## 1. Clone the repository

```bash
git clone <your-github-repository-url>
```

## 2. Navigate into the project

```bash
cd voice-language-translator
```

## 3. Install dependencies

```bash
npm install
```

## 4. Start development server

```bash
npm run dev
```

The application will run at:

```
http://localhost:5173/
```

---

#  How To Use

1. Select the source language.
2. Enter text manually or click the 🎤 Speak button.
3. Allow microphone permission.
4. Select the target language.
5. Click Translate.
6. View the translated output.
7. Click 🔊 Listen to hear the translation.
8. Previous translations appear in History.

---

#  Application Workflow

```
User Voice
    |
    ↓
Speech Recognition API
    |
    ↓
Text Input
    |
    ↓
Translation API
    |
    ↓
Translated Text
    |
    ↓
Speech Synthesis API
    |
    ↓
Audio Output
```

---

# 🔮 Future Improvements

- User authentication
- Save translation history permanently
- More language support
- Offline translation support
- Better AI-powered translations
- Mobile application version

---

